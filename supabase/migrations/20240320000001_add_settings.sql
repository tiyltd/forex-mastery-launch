-- Add settings table for editable payment details
CREATE TABLE IF NOT EXISTS public.settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Enable select for everyone" ON public.settings
    FOR SELECT USING (true);

CREATE POLICY "Enable update for authenticated users" ON public.settings
    FOR UPDATE TO authenticated USING (true);

-- Insert initial settings
INSERT INTO public.settings (key, value)
VALUES 
    ('bank_details', '{"account": "1234567890", "name": "TIY LTD GLOBAL", "bank": "Premium Finance Bank"}'),
    ('crypto_details', '{"address": "0x71C7656EC7ab88b098defB751B7401B5f6d8976F", "network": "USDT (ERC20)"}')
ON CONFLICT (key) DO NOTHING;