import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createServiceClient } from '@/lib/db/client';
import { generateSkillMetadata } from '@/lib/ai/tag-generator';
import { z } from 'zod';

const createSkillSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  description: z.string().max(500).optional(),
  content: z.string().min(1),
  complexity: z.enum(['beginner', 'intermediate', 'advanced']).default('intermediate'),
  status: z.enum(['draft', 'published']).default('published'),
  tags: z.array(z.string()).default([]),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const tags = searchParams.get('tags')?.split(',').filter(Boolean);
    const author = searchParams.get('author');
    const complexity = searchParams.get('complexity');
    const sortBy = searchParams.get('sortBy') || 'newest';
    const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    const supabase = createServiceClient();
    
    let query = supabase
      .from('skills')
      .select(`
        *,
        author:users(username, display_name, avatar_url),
        tags:skill_tags(tag:tags(*))
      `)
      .eq('status', 'published');

    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%,ai_generated_search_text.ilike.%${search}%`);
    }

    if (author) {
      query = query.eq('author.username', author);
    }

    if (complexity) {
      query = query.eq('complexity', complexity);
    }

    if (tags && tags.length > 0) {
      query = query.in('tags.tag.name', tags);
    }

    // Sort
    switch (sortBy) {
      case 'popular':
        query = query.order('downloads_count', { ascending: false });
        break;
      case 'rating':
        query = query.order('avg_rating', { ascending: false });
        break;
      case 'newest':
      default:
        query = query.order('created_at', { ascending: false });
    }

    const { data, error } = await query.range(offset, offset + limit - 1);

    if (error) {
      console.error('Error fetching skills:', error);
      return NextResponse.json({ error: 'Failed to fetch skills' }, { status: 500 });
    }

    return NextResponse.json({ skills: data });
  } catch (error) {
    console.error('Error in GET /api/skills:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validated = createSkillSchema.parse(body);

    const supabase = createServiceClient();

    // Get the current user's Supabase ID
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id')
      .eq('clerk_id', userId)
      .single();

    if (userError || !userData) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Generate AI metadata if content is provided
    let aiGeneratedTags: string[] = [];
    let aiSearchText = '';
    
    try {
      const metadata = await generateSkillMetadata(validated.content);
      aiGeneratedTags = metadata.tags.map(t => t.name);
      aiSearchText = metadata.searchText;
      
      // Use AI description if none provided
      if (!validated.description && metadata.description) {
        validated.description = metadata.description;
      }
    } catch (error) {
      console.error('AI metadata generation failed:', error);
    }

    // Check if slug is unique
    const { data: existingSkill } = await supabase
      .from('skills')
      .select('id')
      .eq('slug', validated.slug)
      .single();

    if (existingSkill) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 409 });
    }

    // Create the skill
    const { data: skill, error: skillError } = await supabase
      .from('skills')
      .insert({
        name: validated.name,
        slug: validated.slug,
        description: validated.description,
        content: validated.content,
        complexity: validated.complexity,
        status: validated.status,
        author_id: userData.id,
        ai_generated_tags: aiGeneratedTags,
        ai_generated_search_text: aiSearchText,
      })
      .select()
      .single();

    if (skillError) {
      console.error('Error creating skill:', skillError);
      return NextResponse.json({ error: 'Failed to create skill' }, { status: 500 });
    }

    // Add tags
    const allTags = [...new Set([...validated.tags, ...aiGeneratedTags])];
    
    for (const tagName of allTags) {
      const normalizedTag = tagName.toLowerCase().trim();
      if (!normalizedTag) continue;

      // Create or get tag
      const { data: existingTag } = await supabase
        .from('tags')
        .select('id')
        .eq('name', normalizedTag)
        .single();

      let tagId;
      if (existingTag) {
        tagId = existingTag.id;
        // Increment usage count
        await supabase.rpc('increment_tag_usage', { tag_id: tagId });
      } else {
        const { data: newTag, error: tagError } = await supabase
          .from('tags')
          .insert({ 
            name: normalizedTag, 
            category: aiGeneratedTags.includes(normalizedTag) ? 'ai_generated' : 'user_added',
            usage_count: 1,
          })
          .select()
          .single();
        
        if (tagError) {
          console.error('Error creating tag:', tagError);
          continue;
        }
        tagId = newTag?.id;
      }

      if (tagId) {
        const { error: linkError } = await supabase
          .from('skill_tags')
          .upsert({ 
            skill_id: skill.id, 
            tag_id: tagId, 
            source: aiGeneratedTags.includes(normalizedTag) ? 'ai' : 'user',
          }, {
            onConflict: 'skill_id,tag_id',
          });

        if (linkError) {
          console.error('Error linking tag:', linkError);
        }
      }
    }

    // Update user's skill count
    await supabase.rpc('increment_user_skill_count', { user_id: userData.id });

    return NextResponse.json({ skill }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid input', details: error.issues }, { status: 400 });
    }
    console.error('Error in POST /api/skills:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
