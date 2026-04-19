-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (synced from Clerk)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_id TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  reputation_score INTEGER DEFAULT 0,
  skills_created_count INTEGER DEFAULT 0,
  total_downloads INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skills table (core entity)
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  content TEXT NOT NULL,
  author_id UUID REFERENCES users(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  complexity TEXT DEFAULT 'intermediate' CHECK (complexity IN ('beginner', 'intermediate', 'advanced')),
  downloads_count INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  avg_rating DECIMAL(2,1) DEFAULT 0,
  ratings_count INTEGER DEFAULT 0,
  ai_generated_tags JSONB DEFAULT '[]',
  ai_generated_search_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tags table
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  category TEXT DEFAULT 'user_added' CHECK (category IN ('ai_generated', 'user_added', 'system')),
  color TEXT,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skill-Tag relationship
CREATE TABLE skill_tags (
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  tag_id UUID REFERENCES tags(id) ON DELETE CASCADE,
  source TEXT DEFAULT 'user' CHECK (source IN ('ai', 'user')),
  confidence DECIMAL(3,2) DEFAULT 1.0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (skill_id, tag_id)
);

-- Ratings & Reviews
CREATE TABLE ratings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(skill_id, user_id)
);

-- Comments
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skill relationships (for mind map)
CREATE TABLE skill_relationships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  source_skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  target_skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  relationship_type TEXT DEFAULT 'similar' CHECK (relationship_type IN ('references', 'extends', 'similar', 'depends_on')),
  strength DECIMAL(3,2) DEFAULT 0.5,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(source_skill_id, target_skill_id)
);

-- User skill installs (for analytics)
CREATE TABLE user_installs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  skill_id UUID REFERENCES skills(id) ON DELETE CASCADE,
  installed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  install_method TEXT DEFAULT 'clipboard' CHECK (install_method IN ('clipboard', 'cli', 'cursor_ext'))
);

-- User badges (gamification)
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  requirement_type TEXT,
  requirement_value INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User-Badge relationship
CREATE TABLE user_badges (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  badge_id UUID REFERENCES badges(id) ON DELETE CASCADE,
  awarded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (user_id, badge_id)
);

-- Indexes for performance
CREATE INDEX idx_skills_author ON skills(author_id);
CREATE INDEX idx_skills_status ON skills(status);
CREATE INDEX idx_skills_slug ON skills(slug);
CREATE INDEX idx_skills_created_at ON skills(created_at DESC);
CREATE INDEX idx_skills_avg_rating ON skills(avg_rating DESC);
CREATE INDEX idx_skills_downloads ON skills(downloads_count DESC);
CREATE INDEX idx_skills_search ON skills USING gin(to_tsvector('english', name || ' ' || COALESCE(description, '') || ' ' || COALESCE(ai_generated_search_text, '')));

CREATE INDEX idx_skill_tags_skill ON skill_tags(skill_id);
CREATE INDEX idx_skill_tags_tag ON skill_tags(tag_id);

CREATE INDEX idx_ratings_skill ON ratings(skill_id);
CREATE INDEX idx_ratings_user ON ratings(user_id);

CREATE INDEX idx_comments_skill ON comments(skill_id);
CREATE INDEX idx_comments_parent ON comments(parent_id);

CREATE INDEX idx_skill_relationships_source ON skill_relationships(source_skill_id);
CREATE INDEX idx_skill_relationships_target ON skill_relationships(target_skill_id);

CREATE INDEX idx_user_installs_user ON user_installs(user_id);
CREATE INDEX idx_user_installs_skill ON user_installs(skill_id);

-- RLS Policies
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_installs ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users are viewable by everyone"
  ON users FOR SELECT
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (clerk_id = auth.uid()::text);

-- Skills policies
CREATE POLICY "Published skills are viewable by everyone"
  ON skills FOR SELECT
  USING (status = 'published' OR author_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

CREATE POLICY "Users can create skills"
  ON skills FOR INSERT
  WITH CHECK (author_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

CREATE POLICY "Users can update their own skills"
  ON skills FOR UPDATE
  USING (author_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

CREATE POLICY "Users can delete their own skills"
  ON skills FOR DELETE
  USING (author_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

-- Tags policies
CREATE POLICY "Tags are viewable by everyone"
  ON tags FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create tags"
  ON tags FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- Skill tags policies
CREATE POLICY "Skill tags are viewable by everyone"
  ON skill_tags FOR SELECT
  USING (true);

CREATE POLICY "Skill authors can manage tags"
  ON skill_tags FOR ALL
  USING (skill_id IN (
    SELECT id FROM skills WHERE author_id IN (
      SELECT id FROM users WHERE clerk_id = auth.uid()::text
    )
  ));

-- Ratings policies
CREATE POLICY "Ratings are viewable by everyone"
  ON ratings FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create ratings"
  ON ratings FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own ratings"
  ON ratings FOR UPDATE
  USING (user_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

CREATE POLICY "Users can delete their own ratings"
  ON ratings FOR DELETE
  USING (user_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

-- Comments policies
CREATE POLICY "Comments are viewable by everyone"
  ON comments FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create comments"
  ON comments FOR INSERT
  WITH CHECK (user_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

CREATE POLICY "Users can update their own comments"
  ON comments FOR UPDATE
  USING (user_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

CREATE POLICY "Users can delete their own comments"
  ON comments FOR DELETE
  USING (user_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

-- Skill relationships policies
CREATE POLICY "Skill relationships are viewable by everyone"
  ON skill_relationships FOR SELECT
  USING (true);

-- User installs policies
CREATE POLICY "Users can view their own installs"
  ON user_installs FOR SELECT
  USING (user_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

CREATE POLICY "Users can create their own installs"
  ON user_installs FOR INSERT
  WITH CHECK (user_id IN (
    SELECT id FROM users WHERE clerk_id = auth.uid()::text
  ));

-- Badges policies
CREATE POLICY "Badges are viewable by everyone"
  ON badges FOR SELECT
  USING (true);

-- User badges policies
CREATE POLICY "User badges are viewable by everyone"
  ON user_badges FOR SELECT
  USING (true);

-- Functions
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_skills_updated_at BEFORE UPDATE ON skills
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ratings_updated_at BEFORE UPDATE ON ratings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to update skill average rating
CREATE OR REPLACE FUNCTION update_skill_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE skills
  SET avg_rating = (
    SELECT ROUND(AVG(rating)::numeric, 1)
    FROM ratings
    WHERE skill_id = COALESCE(NEW.skill_id, OLD.skill_id)
  ),
  ratings_count = (
    SELECT COUNT(*)
    FROM ratings
    WHERE skill_id = COALESCE(NEW.skill_id, OLD.skill_id)
  )
  WHERE id = COALESCE(NEW.skill_id, OLD.skill_id);
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_skill_rating_trigger
AFTER INSERT OR UPDATE OR DELETE ON ratings
FOR EACH ROW EXECUTE FUNCTION update_skill_rating();

-- Insert default badges
INSERT INTO badges (name, description, icon, requirement_type, requirement_value) VALUES
  ('First Skill', 'Created your first skill', 'star', 'skills_created', 1),
  ('Rising Star', '100 downloads in first week', 'trending-up', 'downloads_first_week', 100),
  ('Expert', '5 skills with 4.5+ rating', 'award', 'high_rated_skills', 5),
  ('Community Favorite', '50+ ratings on your skills', 'heart', 'total_ratings', 50),
  ('Connector', 'Skills referenced by 10+ others', 'link', 'references', 10),
  ('Veteran', 'Member for 1 year', 'calendar', 'days_member', 365);
