import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/db/client';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const supabase = createServiceClient();

    const { data: skill, error } = await supabase
      .from('skills')
      .select(`
        *,
        author:users(username, display_name, avatar_url),
        tags:skill_tags(tag:tags(*)),
        ratings:ratings(*, user:users(username, display_name)),
        comments:comments(*, user:users(username, display_name))
      `)
      .eq('slug', slug)
      .eq('status', 'published')
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
      }
      throw error;
    }

    // Increment view count
    await supabase
      .from('skills')
      .update({ views_count: (skill.views_count || 0) + 1 })
      .eq('id', skill.id);

    return NextResponse.json(skill);
  } catch (error) {
    console.error('Error fetching skill:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
