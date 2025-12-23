# 🔧 Supabase RLS Policy Fix

## Problem
You're seeing this error:
```
Error creating entry: StorageApiError: new row violates row-level security policy
```

This happens because Supabase's Row Level Security (RLS) is blocking inserts.

## Solution

### Step 1: Go to Supabase SQL Editor

1. Open your Supabase project: https://supabase.com/dashboard/project/zbtkiueghhfnezzokvyw
2. Click on **SQL Editor** in the left sidebar
3. Click **New query**

### Step 2: Run the Setup SQL

Copy and paste the entire contents of `supabase-setup.sql` into the SQL editor and click **Run**.

Or copy this SQL directly:

```sql
-- Drop existing policies
DROP POLICY IF EXISTS "Enable all access for all users" ON entries;
DROP POLICY IF EXISTS "Allow public read access" ON entries;
DROP POLICY IF EXISTS "Allow public insert access" ON entries;
DROP POLICY IF EXISTS "Allow public update access" ON entries;
DROP POLICY IF EXISTS "Allow public delete access" ON entries;

-- Create new policies that allow public access
CREATE POLICY "Allow public read access"
  ON entries FOR SELECT USING (true);

CREATE POLICY "Allow public insert access"
  ON entries FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update access"
  ON entries FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Allow public delete access"
  ON entries FOR DELETE USING (true);
```

### Step 3: Create Storage Bucket

1. Go to **Storage** in the left sidebar
2. Click **Create a new bucket**
3. Name: `travel-photos`
4. **Important**: Make it **Public** (toggle the public option)
5. Click **Create bucket**

### Step 4: Set Bucket Policies

1. Click on the `travel-photos` bucket
2. Go to **Policies** tab
3. Click **New Policy**
4. Choose **For full customization**
5. Add these policies:

**Policy 1: Allow public uploads**
- Policy name: `Allow public uploads`
- Allowed operation: `INSERT`
- Target roles: `public`
- USING expression: `true`

**Policy 2: Allow public reads**
- Policy name: `Allow public reads`
- Allowed operation: `SELECT`
- Target roles: `public`
- USING expression: `true`

Or run this SQL:

```sql
-- Storage policies
CREATE POLICY "Allow public uploads"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'travel-photos');

CREATE POLICY "Allow public reads"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'travel-photos');
```

### Step 5: Restart Dev Server

After making these changes:

```bash
# Stop the dev server (Ctrl+C)
# Start it again
npm run dev
```

### Step 6: Test

Try creating a new entry in the app. It should work now! ✅

## Why This Works

For a single-user personal travel diary, we don't need authentication. The RLS policies now allow:
- ✅ Anyone to read entries
- ✅ Anyone to create entries
- ✅ Anyone to update entries
- ✅ Anyone to delete entries
- ✅ Anyone to upload/view photos

This is perfect for a personal app. If you want to add authentication later, you can update these policies.

## Need Help?

If you still see errors, check:
1. The policies were created successfully (check SQL Editor output)
2. The storage bucket is PUBLIC
3. The dev server was restarted
4. Your browser console for any other errors

