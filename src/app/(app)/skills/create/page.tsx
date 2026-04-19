'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { createClient } from '@/lib/db/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Loader2,
  Sparkles,
  Plus,
  X,
  Save,
  Eye,
  Send
} from 'lucide-react';
import { generateSkillMetadata } from '@/lib/ai/tag-generator';

export default function CreateSkillPage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const [supabase, setSupabase] = useState<ReturnType<typeof createClient> | null>(null);
  
  useEffect(() => {
    setSupabase(createClient());
  }, []);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [complexity, setComplexity] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [status, setStatus] = useState<'draft' | 'published'>('published');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatingAI, setGeneratingAI] = useState(false);

  if (!isLoaded) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold mb-4">Sign In Required</h1>
          <p className="text-muted-foreground mb-6">
            You need to be signed in to create skills.
          </p>
          <Link href="/sign-in">
            <Button>Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slug) {
      setSlug(value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
    }
  };

  const handleAddTag = () => {
    if (newTag && !tags.includes(newTag.toLowerCase())) {
      setTags([...tags, newTag.toLowerCase()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleAIGenerate = async () => {
    if (!content) return;
    
    setGeneratingAI(true);
    try {
      const metadata = await generateSkillMetadata(content);
      
      if (metadata.description && !description) {
        setDescription(metadata.description);
      }
      
      if (metadata.complexity) {
        setComplexity(metadata.complexity);
      }
      
      // Merge AI tags with user tags
      const aiTagNames = metadata.tags.map(t => t.name.toLowerCase());
      const newTags = [...new Set([...tags, ...aiTagNames])];
      setTags(newTags.slice(0, 10));
    } catch (error) {
      console.error('Error generating AI metadata:', error);
    } finally {
      setGeneratingAI(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !slug || !content || !supabase) return;

    setLoading(true);
    try {
      // Get the current user's ID from Supabase
      const { data: userData } = await supabase
        .from('users')
        .select('id')
        .eq('clerk_id', user.id)
        .single();

      if (!userData) {
        throw new Error('User not found in database');
      }

      // Create the skill
      const { data: skill, error: skillError } = await supabase
        .from('skills')
        .insert({
          name,
          slug,
          description,
          content,
          complexity,
          status,
          author_id: userData.id,
        })
        .select()
        .single();

      if (skillError) throw skillError;

      // Add tags
      if (tags.length > 0 && skill) {
        for (const tagName of tags) {
          // Create or get tag
          const { data: existingTag } = await supabase
            .from('tags')
            .select('id')
            .eq('name', tagName)
            .single();

          let tagId;
          if (existingTag) {
            tagId = existingTag.id;
          } else {
            const { data: newTag } = await supabase
              .from('tags')
              .insert({ name: tagName, category: 'user_added' })
              .select()
              .single();
            tagId = newTag?.id;
          }

          if (tagId) {
            await supabase
              .from('skill_tags')
              .insert({ skill_id: skill.id, tag_id: tagId, source: 'user' });
          }
        }
      }

      router.push(`/skills/${slug}`);
    } catch (error) {
      console.error('Error creating skill:', error);
      alert('Failed to create skill. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/skills">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold">Create New Skill</h1>
          <p className="text-muted-foreground">Share your expertise with the community</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>
              Give your skill a clear name and description
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                placeholder="e.g., React Hooks Best Practices"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug *</Label>
              <Input
                id="slug"
                placeholder="react-hooks-best-practices"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">
                This will be used in the URL: /skills/{slug || 'your-slug'}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                placeholder="Briefly describe what this skill covers..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Content */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Skill Content *</CardTitle>
                <CardDescription>
                  Write your skill in Markdown format
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAIGenerate}
                disabled={!content || generatingAI}
                className="gap-2"
              >
                {generatingAI ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Auto-Tag with AI
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <textarea
              id="content"
              className="w-full min-h-[400px] p-4 rounded-md border bg-background font-mono text-sm resize-y"
              placeholder={`---
name: your-skill-name
description: A brief description of what this skill does
---

# Your Skill Title

Write your skill content here using Markdown...

## Section 1

- Point 1
- Point 2

\`\`\`typescript
// Code examples
function example() {
  return "Hello World";
}
\`\`\``}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </CardContent>
        </Card>

        {/* Tags */}
        <Card>
          <CardHeader>
            <CardTitle>Tags</CardTitle>
            <CardDescription>
              Add tags to help others find your skill
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Add a tag (e.g., react, typescript)"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
              />
              <Button type="button" onClick={handleAddTag} variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="gap-1">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="complexity">Complexity Level</Label>
              <select
                id="complexity"
                className="w-full h-10 px-3 rounded-md border bg-background"
                value={complexity}
                onChange={(e) => setComplexity(e.target.value as typeof complexity)}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                className="w-full h-10 px-3 rounded-md border bg-background"
                value={status}
                onChange={(e) => setStatus(e.target.value as typeof status)}
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <Link href="/skills">
            <Button variant="ghost" type="button">
              Cancel
            </Button>
          </Link>
          <Button 
            type="submit" 
            size="lg"
            disabled={!name || !slug || !content || loading}
            className="gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                {status === 'published' ? 'Publish Skill' : 'Save Draft'}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
