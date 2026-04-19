export type User = {
  id: string;
  clerk_id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  reputation_score: number;
  skills_created_count: number;
  total_downloads: number;
  created_at: string;
};

export type SkillStatus = 'draft' | 'published' | 'archived';
export type SkillComplexity = 'beginner' | 'intermediate' | 'advanced';

export type Skill = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  content: string;
  author_id: string | null;
  status: SkillStatus;
  complexity: SkillComplexity;
  downloads_count: number;
  views_count: number;
  avg_rating: number;
  ratings_count: number;
  ai_generated_tags: string[];
  ai_generated_search_text: string | null;
  created_at: string;
  updated_at: string;
  author?: User;
  tags?: { tag: Tag }[];
};

export type Tag = {
  id: string;
  name: string;
  category: 'ai_generated' | 'user_added' | 'system';
  color: string | null;
  usage_count: number;
};

export type SkillTag = {
  skill_id: string;
  tag_id: string;
  source: 'ai' | 'user';
  confidence: number;
  tag?: Tag;
};

export type Rating = {
  id: string;
  skill_id: string;
  user_id: string;
  rating: number;
  review_text: string | null;
  helpful_count: number;
  created_at: string;
  user?: User;
};

export type Comment = {
  id: string;
  skill_id: string;
  user_id: string;
  parent_id: string | null;
  content: string;
  created_at: string;
  updated_at: string;
  user?: User;
  replies?: Comment[];
};

export type SkillRelationship = {
  id: string;
  source_skill_id: string;
  target_skill_id: string;
  relationship_type: 'references' | 'extends' | 'similar' | 'depends_on';
  strength: number;
  source_skill?: Skill;
  target_skill?: Skill;
};

export type Badge = {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  requirement_type: string | null;
  requirement_value: number | null;
};

export type UserBadge = {
  user_id: string;
  badge_id: string;
  awarded_at: string;
  badge?: Badge;
};

export type CreateSkillInput = {
  name: string;
  slug: string;
  description?: string;
  content: string;
  status?: SkillStatus;
  complexity?: SkillComplexity;
  tags?: string[];
};

export type UpdateSkillInput = Partial<CreateSkillInput>;

export type SkillWithRelations = Skill & {
  author: User | null;
  tags: (SkillTag & { tag: Tag })[];
  ratings: Rating[];
  comments: Comment[];
  relationships: SkillRelationship[];
};

export type SkillFilters = {
  search?: string;
  tags?: string[];
  author?: string;
  complexity?: SkillComplexity;
  status?: SkillStatus;
  sortBy?: 'newest' | 'popular' | 'rating' | 'downloads';
};

export type AIMetadataResult = {
  tags: { name: string; confidence: number }[];
  description: string;
  categories: string[];
  complexity: SkillComplexity;
  searchText: string;
};
