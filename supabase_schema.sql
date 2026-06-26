-- Nominations table
CREATE TABLE IF NOT EXISTS nominations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  nominee_name TEXT NOT NULL,
  nominee_age INTEGER NOT NULL,
  nominee_location TEXT NOT NULL,
  category TEXT NOT NULL,
  proof_of_impact TEXT NOT NULL,
  summary TEXT NOT NULL,
  evidence_files TEXT[], -- URLs to files
  status TEXT DEFAULT 'pending', -- pending, reviewed, approved, rejected
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE nominations ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Users can view their own nominations"
ON nominations FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own nominations"
ON nominations FOR INSERT
WITH CHECK (auth.uid() = user_id);
