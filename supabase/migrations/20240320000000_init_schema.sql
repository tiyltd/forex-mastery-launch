-- Create payments table
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    payment_method TEXT NOT NULL,
    transaction_id TEXT NOT NULL UNIQUE,
    proof_url TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Policies
-- 1. Allow public to insert payment requests
CREATE POLICY "Enable insert for everyone" ON public.payments
    FOR INSERT WITH CHECK (true);

-- 2. Allow admins to view all payments
-- For simplicity in this demo, we'll allow authenticated users to view
-- In a real app, you'd check for an 'admin' role
CREATE POLICY "Enable select for authenticated users" ON public.payments
    FOR SELECT TO authenticated USING (true);

-- 3. Allow admins to update status
CREATE POLICY "Enable update for authenticated users" ON public.payments
    FOR UPDATE TO authenticated USING (true);

-- Create a function to handle updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.payments
    FOR EACH ROW
    EXECUTE FUNCTION handle_updated_at();

-- Indexing for performance
CREATE INDEX IF NOT EXISTS payments_email_idx ON public.payments (email);
CREATE INDEX IF NOT EXISTS payments_status_idx ON public.payments (status);
CREATE INDEX IF NOT EXISTS payments_created_at_idx ON public.payments (created_at DESC);