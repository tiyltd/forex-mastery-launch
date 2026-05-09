-- Update settings with provided values
INSERT INTO public.settings (key, value)
VALUES 
    ('bank_details', '{"account": "9162220709", "name": "TIY LTD GLOBAL", "bank": "OPay"}'),
    ('crypto_details', '[
        {"label": "TRC20 (USDT)", "address": "TYNxux1CeiRaB4STENA3wBSGm3aMonE5kz"},
        {"label": "BTC", "address": "1MHrt9Joytex4xzBFWMpYqcBE949ZHLWVW"},
        {"label": "ETH USDT", "address": "0x469cbb7a588dbe40f053bec763cae5848886673a"},
        {"label": "Tron (TRC20)", "address": "TYNxux1CeiRaB4STENA3wBSGm3aMonE5kz"}
    ]'),
    ('contact_details', '{"phone": "+2347070421421", "email": "tiyltdbusiness@gmail.com"}')
ON CONFLICT (key) DO UPDATE SET 
    value = EXCLUDED.value,
    updated_at = NOW();