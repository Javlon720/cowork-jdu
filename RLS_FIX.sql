-- Enable Row Level Security (RLS) on the public.users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 1. POLICY: Service Role Full Access
-- The 'service_role' (used by the Node.js backend with the Service Key) gets full permissions (INSERT, SELECT, UPDATE, DELETE).
-- This bypasses RLS for backend operations, fixing the "new row violates row-level security policy" error.
DROP POLICY IF EXISTS "Service Role Full Access" ON public.users;
CREATE POLICY "Service Role Full Access"
ON public.users
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- 2. POLICY: Authenticated Access (Select Own Data)
-- Users logged in via Supabase Auth ('authenticated' role) can ONLY view their own row.
-- This compares the 'id' column with the JWT's user ID (auth.uid()).
DROP POLICY IF EXISTS "Authenticated Select Own" ON public.users;
CREATE POLICY "Authenticated Select Own"
ON public.users
FOR SELECT
TO authenticated
USING (auth.uid() = id);
