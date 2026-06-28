-- Probe Salone Supabase Schema for Postgres

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Nominations table for secure submissions
CREATE TABLE IF NOT EXISTS nominations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  nominee_name TEXT NOT NULL,
  nominee_age INTEGER NOT NULL,
  nominee_location TEXT NOT NULL,
  category TEXT NOT NULL,
  one_line_proof TEXT NOT NULL,
  full_narrative TEXT NOT NULL,
  social_proof_link TEXT,
  status TEXT DEFAULT 'pending', -- pending, reviewed, approved, rejected
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Profiles sync (Optional: if we want to mirror Strapi for performance or auth-locked views)
-- For now, Strapi handles editorial content, Supabase handles transactional/auth data.

-- Enable Row Level Security
ALTER TABLE nominations ENABLE ROW LEVEL SECURITY;

-- Policies for security
CREATE POLICY "Users can only view their own nominations"
ON nominations FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can only create their own nominations"
ON nominations FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Newsletter Subscribers (optional, can also use Resend API directly)
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
