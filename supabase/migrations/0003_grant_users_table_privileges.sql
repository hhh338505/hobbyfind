-- Grant privileges on public.users for server-side auth (service_role)
-- Fixes: permission denied for table users (PostgreSQL 42501)

GRANT USAGE ON SCHEMA public TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.users TO service_role;

GRANT SELECT, UPDATE ON TABLE public.users TO authenticated;