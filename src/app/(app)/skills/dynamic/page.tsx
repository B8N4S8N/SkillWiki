'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/db/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft,
  Star, 
  Download, 
  Calendar,
  User,
  Copy,
  Check,
  Terminal,
  Loader2,
  Edit,
  Share2,
  MessageSquare,
  GitBranch
} from 'lucide-react';
import { Skill, Tag, Rating, Comment } from '@/types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

type SkillWithRelations = Skill & {
  author: { username: string; display_name: string; avatar_url: string } | null;
  tags: { tag: Tag }[];
  ratings: (Rating & { user: { username: string; display_name: string } })[];
  comments: (Comment & { user: { username: string; display_name: string } })[];
};

const complexityLabels = {
  beginner: { label: 'Beginner', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  intermediate: { label: 'Intermediate', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
  advanced: { label: 'Advanced', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
};

export default function SkillDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [skill, setSkill] = useState<SkillWithRelations | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [supabase, setSupabase] = useState<ReturnType<typeof createClient> | null>(null);

  useEffect(() => {
    setSupabase(createClient());
  }, []);

  useEffect(() => {
    if (slug && supabase) {
      fetchSkill();
    }
  }, [slug, supabase]);

  async function fetchSkill() {
    if (!supabase) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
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

      if (error) throw error;
      setSkill(data);
    } catch (error) {
      console.error('Error fetching skill:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyToClipboard() {
    if (!skill) return;
    const client = supabase;
    if (!client) return;
    
    try {
      await navigator.clipboard.writeText(skill.content);
      setCopied(true);
      
      // Track the copy event
      await client
        .from('user_installs')
        .insert({ skill_id: skill.id, install_method: 'clipboard' });
      
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }

  async function handleRate(rating: number) {
    if (!skill) return;
    const client = supabase;
    if (!client) return;
    
    try {
      const { error } = await client
        .from('ratings')
        .upsert({
          skill_id: skill.id,
          rating,
        }, {
          onConflict: 'skill_id,user_id',
        });

      if (error) throw error;
      setUserRating(rating);
      fetchSkill();
    } catch (error) {
      console.error('Error rating skill:', error);
    }
  }

  async function handleComment() {
    if (!skill || !commentText.trim()) return;
    const client = supabase;
    if (!client) return;
    
    try {
      const { error } = await client
        .from('comments')
        .insert({
          skill_id: skill.id,
          content: commentText,
        });

      if (error) throw error;
      setCommentText('');
      fetchSkill();
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold mb-2">Skill Not Found</h1>
          <p className="text-muted-foreground mb-4">
            The skill you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link href="/skills">
            <Button>Back to Skills</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <Link href="/skills" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Skills
      </Link>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{skill.name}</h1>
            <span className={cn(
              'px-2 py-0.5 text-xs rounded-full',
              complexityLabels[skill.complexity].color
            )}>
              {complexityLabels[skill.complexity].label}
            </span>
          </div>
          
          <p className="text-lg text-muted-foreground mb-4">
            {skill.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <User className="h-4 w-4" />
              by {skill.author?.display_name || skill.author?.username || 'Anonymous'}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(skill.created_at).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1">
              <Download className="h-4 w-4" />
              {skill.downloads_count} installs
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4" />
              {skill.avg_rating > 0 ? `${skill.avg_rating.toFixed(1)} (${skill.ratings_count})` : 'No ratings'}
            </span>
          </div>

          {skill.tags && skill.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {skill.tags.map(({ tag }) => (
                <Badge key={tag.id} variant="secondary">
                  {tag.name}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 lg:w-64">
          <Button 
            size="lg" 
            className="gap-2 w-full"
            onClick={handleCopyToClipboard}
          >
            {copied ? (
              <>
                <Check className="h-5 w-5" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-5 w-5" />
                Copy to Clipboard
              </>
            )}
          </Button>
          
          <div className="p-3 bg-muted rounded-lg text-sm">
            <p className="text-muted-foreground mb-2">Or install via CLI:</p>
            <code className="block bg-background p-2 rounded border font-mono text-xs">
              npx skillwiki install {skill.slug}
            </code>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 gap-2">
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Link href={`/skills/${skill.slug}/mindmap`} className="flex-1">
              <Button variant="outline" className="w-full gap-2">
                <GitBranch className="h-4 w-4" />
                Mind Map
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="content" className="space-y-6">
        <TabsList>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="ratings">
            Ratings ({skill.ratings?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="comments">
            Comments ({skill.comments?.length || 0})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {skill.content}
                </ReactMarkdown>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ratings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rate this Skill</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRate(star)}
                    className="p-1 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={cn(
                        'h-8 w-8',
                        star <= userRating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-muted-foreground'
                      )}
                    />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {skill.ratings && skill.ratings.length > 0 ? (
            <div className="space-y-4">
              {skill.ratings.map((rating) => (
                <Card key={rating.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">
                        {rating.user?.display_name || rating.user?.username}
                      </span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              'h-4 w-4',
                              i < rating.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-muted-foreground'
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    {rating.review_text && (
                      <p className="text-muted-foreground">{rating.review_text}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No ratings yet. Be the first to rate!
            </p>
          )}
        </TabsContent>

        <TabsContent value="comments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add a Comment</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                className="w-full min-h-[100px] p-3 rounded-md border bg-background resize-y"
                placeholder="Share your thoughts..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <Button 
                className="mt-3"
                onClick={handleComment}
                disabled={!commentText.trim()}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Post Comment
              </Button>
            </CardContent>
          </Card>

          {skill.comments && skill.comments.length > 0 ? (
            <div className="space-y-4">
              {skill.comments.map((comment) => (
                <Card key={comment.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">
                        {comment.user?.display_name || comment.user?.username}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {new Date(comment.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p>{comment.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No comments yet. Start the conversation!
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
