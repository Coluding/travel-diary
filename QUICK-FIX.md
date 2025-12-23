# ⚡ Quick Fix for RLS Error

## The Error You're Seeing

```
Error creating entry: StorageApiError: new row violates row-level security policy
```

## The Fix (2 minutes)

### 1. Go to Supabase SQL Editor

https://supabase.com/dashboard/project/zbtkiueghhfnezzokvyw/sql

### 2. Run This SQL

```sql
-- Fix the RLS policies
DROP POLICY IF EXISTS "Enable all access for all users" ON entries;

CREATE POLICY "Allow public read access"
  ON entries FOR SELECT USING (true);

CREATE POLICY "Allow public insert access"
  ON entries FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update access"
  ON entries FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Allow public delete access"
  ON entries FOR DELETE USING (true);

-- Fix storage policies
CREATE POLICY "Allow public uploads"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'travel-photos');

CREATE POLICY "Allow public reads"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'travel-photos');
```

### 3. Refresh Your Browser

That's it! Try creating an entry again. ✅

---

**Why this works:** The old policy syntax wasn't working correctly. These separate policies for SELECT, INSERT, UPDATE, and DELETE operations work properly with Supabase's RLS system.
