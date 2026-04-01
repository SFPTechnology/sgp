-- Create projects_5w2h table for storing 5W2H project data
CREATE TABLE IF NOT EXISTS projects_5w2h (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  data JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),

  -- Indexes for performance
  CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects_5w2h(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects_5w2h(created_at DESC);

-- Enable Row Level Security
ALTER TABLE projects_5w2h ENABLE ROW LEVEL SECURITY;

-- Create RLS policy: Users can access their own projects
CREATE POLICY IF NOT EXISTS "Users can access their own projects"
  ON projects_5w2h
  FOR ALL
  USING (auth.uid() = user_id);

-- Create documents table for Story 2.2
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects_5w2h(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  format TEXT NOT NULL CHECK (format IN ('pdf', 'docx')),
  file_path TEXT NOT NULL,
  file_size INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create indexes for documents
CREATE INDEX IF NOT EXISTS idx_documents_project_id ON documents(project_id);
CREATE INDEX IF NOT EXISTS idx_documents_user_id ON documents(user_id);
CREATE INDEX IF NOT EXISTS idx_documents_created_at ON documents(created_at DESC);

-- Enable RLS for documents
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS "Users can access their own documents"
  ON documents
  FOR ALL
  USING (auth.uid() = user_id);
