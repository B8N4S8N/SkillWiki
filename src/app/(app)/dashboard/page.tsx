'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { createClient } from '@/lib/db/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  Star, 
  Download, 
  Award,
  Loader2,
  Sparkles,
  Edit,
  Eye,
  Trash2
} from 'lucide-react';
import { Skill, User, Badge as UserBadge } from '@/types';

type UserWithStats = User & {
  badges: { badge: UserBadge }[];
};

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const [supabase, setSupabase] = useState<ReturnType<typeof createClient> | null>(null);
  
  const [profile, setProfile] = useState<UserWithStats | null>(null);
  const [mySkills, setMySkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSupabase(createClient());
  }, []);

  useEffect(() => {
    if (isLoaded && user && supabase) {
      fetchProfile();
      fetchMySkills();
    }
  }, [isLoaded, user, supabase]);

  async function fetchProfile() {
    if (!supabase || !user) return;
    try {
      const { data, error } = await supabase
        .from('users')
        .select(`
          *,
          badges:user_badges(badge:badges(*))
        `)
        .eq('clerk_id', user?.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  }

  async function fetchMySkills() {
    if (!supabase || !user) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .eq('author.clerk_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMySkills(data || []);
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteSkill(skillId: string) {
    if (!confirm('Are you sure you want to delete this skill?')) return;
    
    const client = supabase;
    if (!client) return;

    try {
      const { error } = await client
        .from('skills')
        .delete()
        .eq('id', skillId);

      if (error) throw error;
      fetchMySkills();
    } catch (error) {
      console.error('Error deleting skill:', error);
    }
  }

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
            Please sign in to view your dashboard.
          </p>
          <Link href="/sign-in">
            <Button>Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
        <div className="flex items-center gap-4">
          {profile?.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.display_name || profile.username || 'User'}
              className="w-20 h-20 rounded-full object-cover"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-primary">
                {(profile?.display_name || profile?.username || 'U').charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold">
              {profile?.display_name || profile?.username || 'User'}
            </h1>
            <p className="text-muted-foreground">@{profile?.username}</p>
            {profile?.bio && (
              <p className="text-sm mt-1">{profile.bio}</p>
            )}
          </div>
        </div>

        <div className="flex-1" />

        <div className="flex gap-4">
          <div className="text-center px-4 py-2 bg-muted rounded-lg">
            <div className="text-2xl font-bold">{profile?.skills_created_count || 0}</div>
            <div className="text-xs text-muted-foreground">Skills</div>
          </div>
          <div className="text-center px-4 py-2 bg-muted rounded-lg">
            <div className="text-2xl font-bold">{profile?.total_downloads || 0}</div>
            <div className="text-xs text-muted-foreground">Downloads</div>
          </div>
          <div className="text-center px-4 py-2 bg-muted rounded-lg">
            <div className="text-2xl font-bold">{profile?.reputation_score || 0}</div>
            <div className="text-xs text-muted-foreground">Reputation</div>
          </div>
        </div>
      </div>

      {/* Badges */}
      {profile?.badges && profile.badges.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-3">Badges</h2>
          <div className="flex flex-wrap gap-2">
            {profile.badges.map(({ badge }) => (
              <Badge key={badge.id} variant="secondary" className="gap-1 px-3 py-1">
                <Award className="h-3.5 w-3.5" />
                {badge.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="skills">
        <TabsList>
          <TabsTrigger value="skills">My Skills</TabsTrigger>
          <TabsTrigger value="drafts">Drafts</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
        </TabsList>

        <TabsContent value="skills" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Published Skills</h2>
            <Link href="/skills/create">
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                Create Skill
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : mySkills.filter(s => s.status === 'published').length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No skills yet</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first skill and share it with the community!
                </p>
                <Link href="/skills/create">
                  <Button>Create Your First Skill</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mySkills
                .filter(s => s.status === 'published')
                .map((skill) => (
                  <Card key={skill.id}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{skill.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {skill.description || 'No description'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pb-3">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Download className="h-4 w-4" />
                          {skill.downloads_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-4 w-4" />
                          {skill.avg_rating > 0 ? skill.avg_rating.toFixed(1) : '-'}
                        </span>
                      </div>
                    </CardContent>
                    <div className="px-6 pb-4 flex gap-2">
                      <Link href={`/skills/${skill.slug}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full gap-2">
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                      </Link>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="gap-2"
                        onClick={() => handleDeleteSkill(skill.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="drafts" className="space-y-4">
          <h2 className="text-lg font-semibold">Draft Skills</h2>
          
          {mySkills.filter(s => s.status === 'draft').length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No drafts</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mySkills
                .filter(s => s.status === 'draft')
                .map((skill) => (
                  <Card key={skill.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{skill.name}</CardTitle>
                        <Badge variant="secondary">Draft</Badge>
                      </div>
                      <CardDescription className="line-clamp-2">
                        {skill.description || 'No description'}
                      </CardDescription>
                    </CardHeader>
                    <div className="px-6 pb-4 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 gap-2">
                        <Edit className="h-4 w-4" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDeleteSkill(skill.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="stats">
          <Card>
            <CardHeader>
              <CardTitle>Your Impact</CardTitle>
              <CardDescription>
                See how your skills are helping the community
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 bg-muted rounded-lg text-center">
                  <div className="text-3xl font-bold">{profile?.total_downloads || 0}</div>
                  <div className="text-sm text-muted-foreground">Total Downloads</div>
                </div>
                <div className="p-4 bg-muted rounded-lg text-center">
                  <div className="text-3xl font-bold">
                    {mySkills.reduce((acc, s) => acc + s.ratings_count, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Ratings</div>
                </div>
                <div className="p-4 bg-muted rounded-lg text-center">
                  <div className="text-3xl font-bold">
                    {mySkills.length > 0
                      ? (mySkills.reduce((acc, s) => acc + s.avg_rating, 0) / mySkills.length).toFixed(1)
                      : '0.0'}
                  </div>
                  <div className="text-sm text-muted-foreground">Average Rating</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
