-- ============================================
-- Reisetagebuch - Supabase Database Setup
-- ============================================
-- Run this SQL in your Supabase SQL Editor
-- (Dashboard > SQL Editor > New Query)

-- 1. Create the entries table
CREATE TABLE IF NOT EXISTS entries (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  location_name text NOT NULL,
  latitude decimal NOT NULL,
  longitude decimal NOT NULL,
  entry_date date NOT NULL,
  photos text[] DEFAULT '{}'::text[]
);

-- 2. Enable Row Level Security
ALTER TABLE entries ENABLE ROW LEVEL SECURITY;

-- 3. Drop existing policies if any
DROP POLICY IF EXISTS "Enable all access for all users" ON entries;
DROP POLICY IF EXISTS "Allow public read access" ON entries;
DROP POLICY IF EXISTS "Allow public insert access" ON entries;
DROP POLICY IF EXISTS "Allow public update access" ON entries;
DROP POLICY IF EXISTS "Allow public delete access" ON entries;

-- 4. Create policies that allow ALL operations without authentication
-- (This is safe for a single-user personal app)

-- Allow anyone to read entries
CREATE POLICY "Allow public read access"
  ON entries
  FOR SELECT
  USING (true);

-- Allow anyone to insert entries
CREATE POLICY "Allow public insert access"
  ON entries
  FOR INSERT
  WITH CHECK (true);

-- Allow anyone to update entries
CREATE POLICY "Allow public update access"
  ON entries
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Allow anyone to delete entries
CREATE POLICY "Allow public delete access"
  ON entries
  FOR DELETE
  USING (true);

-- 5. Create storage bucket for photos (if not exists)
-- Note: You need to create this in the Supabase Dashboard under Storage
-- Bucket name: travel-photos
-- Make it PUBLIC so photos can be displayed

-- 6. Verify the setup
SELECT 
  schemaname,
  tablename,
  rowsecurity
FROM pg_tables 
WHERE tablename = 'entries';

-- You should see rowsecurity = true

-- 7. Test insert (optional)
-- INSERT INTO entries (title, content, location_name, latitude, longitude, entry_date)
-- VALUES ('Test Entry', 'This is a test', 'Berlin, Germany', 52.5200, 13.4050, CURRENT_DATE);

-- 8. Verify policies
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE tablename = 'entries';

-- You should see 4 policies (SELECT, INSERT, UPDATE, DELETE)

