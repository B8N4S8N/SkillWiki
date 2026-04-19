'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/db/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { 
  Search, 
  Plus, 
  Star, 
  Download, 
  Filter,
  ChevronDown,
  Loader2,
  Sparkles
} from 'lucide-react';
import { Skill, SkillComplexity, Tag } from '@/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

type SkillWithAuthor = Skill & {
  author: { username: string; display_name: string; avatar_url: string } | null;
  tags: { tag: Tag }[];
};

const complexityLabels: Record<SkillComplexity, { label: string; color: string }> = {
  beginner: { label: 'Beginner', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  intermediate: { label: 'Intermediate', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' },
  advanced: { label: 'Advanced', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
};

export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillWithAuthor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'rating'>('newest');
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [supabase, setSupabase] = useState<ReturnType<typeof createClient> | null>(null);

  useEffect(() => {
    setSupabase(createClient());
  }, []);

  useEffect(() => {
    if (supabase) {
      fetchSkills();
      fetchTags();
    }
  }, [sortBy, selectedTags, supabase]);

  async function fetchSkills() {
    if (!supabase) return;
    setLoading(true);
    try {
      let query = supabase
        .from('skills')
        .select(`
          *,
          author:users(username, display_name, avatar_url),
          tags:skill_tags(tag:tags(*))
        `)
        .eq('status', 'published');

      if (searchQuery) {
        query = query.or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%`);
      }

      if (selectedTags.length > 0) {
        query = query.in('tags.tag.name', selectedTags);
      }

      // Sort
      if (sortBy === 'newest') {
        query = query.order('created_at', { ascending: false });
      } else if (sortBy === 'popular') {
        query = query.order('downloads_count', { ascending: false });
      } else if (sortBy === 'rating') {
        query = query.order('avg_rating', { ascending: false });
      }

      const { data, error } = await query.limit(50);

      if (error) throw error;
      setSkills(data || []);
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchTags() {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from('tags')
        .select('*')
        .order('usage_count', { ascending: false })
        .limit(20);

      if (error) {
        console.error('Supabase error details:', {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint,
        });
        throw error;
      }
      setAllTags(data || []);
    } catch (error) {
      console.error('Error fetching tags:', error);
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchSkills();
  };

  const toggleTag = (tagName: string) => {
    setSelectedTags(prev => 
      prev.includes(tagName) 
        ? prev.filter(t => t !== tagName)
        : [...prev, tagName]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Browse Skills</h1>
          <p className="text-muted-foreground mt-1">
            Discover and install agent skills from the community
          </p>
        </div>
        <Link href="/skills/create">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Skill
          </Button>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 mb-8">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search skills..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Sort
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setSortBy('newest')}>
                Newest First
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('popular')}>
                Most Popular
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('rating')}>
                Highest Rated
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </form>

        {/* Tags Filter */}
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => toggleTag(tag.name)}
                className={cn(
                  'px-3 py-1 text-xs rounded-full transition-colors',
                  selectedTags.includes(tag.name)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                )}
              >
                {tag.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Skills Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : skills.length === 0 ? (
        <div className="text-center py-20">
          <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No skills found</h3>
          <p className="text-muted-foreground">
            {searchQuery || selectedTags.length > 0 
              ? 'Try adjusting your search or filters'
              : 'Be the first to share a skill!'}
          </p>
          {!searchQuery && selectedTags.length === 0 && (
            <Link href="/skills/create" className="mt-4 inline-block">
              <Button>Create Your First Skill</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <Link key={skill.id} href={`/skills/${skill.slug}`}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {skill.name}
                      </CardTitle>
                    </div>
                    <span className={cn(
                      'px-2 py-0.5 text-xs rounded-full whitespace-nowrap',
                      complexityLabels[skill.complexity].color
                    )}>
                      {complexityLabels[skill.complexity].label}
                    </span>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {skill.description || 'No description provided'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-3">
                  {skill.tags && skill.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {skill.tags.slice(0, 4).map(({ tag }) => (
                        <Badge key={tag.id} variant="secondary" className="text-xs">
                          {tag.name}
                        </Badge>
                      ))}
                      {skill.tags.length > 4 && (
                        <Badge variant="secondary" className="text-xs">
                          +{skill.tags.length - 4}
                        </Badge>
                      )}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="pt-3 border-t flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Download className="h-3.5 w-3.5" />
                      {skill.downloads_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" />
                      {skill.avg_rating > 0 ? skill.avg_rating.toFixed(1) : '-'}
                    </span>
                  </div>
                  <span>
                    by {skill.author?.display_name || skill.author?.username || 'Anonymous'}
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
