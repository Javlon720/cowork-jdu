-- 🔒 Secure Row Level Security (RLS) Configuration
-- For: Node.js Custom Backend + Supabase PostgreSQL

-- 1. Enable RLS on the users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 2. POLICY: Backend/Admin Full Access
-- The Node.js backend should use the SUPABASE_SERVICE_ROLE_KEY (not Anon Key)
-- to bypass RLS and manage users. This policy explicitly allows that role.
DROP POLICY IF EXISTS "Service Role Full Access" ON public.users;
CREATE POLICY "Service Role Full Access"
ON public.users
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- 3. POLICY: Restrict Public/Anon Access
-- Since we handle Auth in Node.js, we do NOT want the public (browser with Anon Key)
-- to be able to read/write the users table directly.
-- By default, RLS denies everything not explicitly allowed.
-- effectively blocking 'anon' role.

-- 4. GRANT PERMISSIONS
-- Ensure the service_role has Postgres level permissions
GRANT ALL ON public.users TO service_role;
