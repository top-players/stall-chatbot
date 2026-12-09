-- ============================================================================
-- Update Stalls 3, 6, 7, 8 in public.stalls and public.items
-- Run this in the Supabase SQL Editor (requires admin/postgres role).
-- ============================================================================

BEGIN;

-- Update Stall 3 to Karigar Bazaar
UPDATE public.stalls
SET department_name = 'Karigar Bazaar',
    tagline = 'Handcrafted artisan goods & bazaar'
WHERE stall_number = 3;

-- Update Stalls 6, 7, 8
UPDATE public.stalls
SET department_name = 'Stall 6 (name pending)',
    tagline = 'embroidery, poips, and jewelry',
    description = 'embroidery, poips, and jewelry'
WHERE stall_number = 6;

UPDATE public.stalls
SET department_name = 'Stall 7 (name pending)',
    tagline = 'gift packaging, envelope, or scented candles',
    description = 'gift packaging, envelope, or scented candles'
WHERE stall_number = 7;

UPDATE public.stalls
SET department_name = 'Stall 8 (name pending)',
    tagline = 'work with wood and bamboo',
    description = 'work with wood and bamboo'
WHERE stall_number = 8;

-- Replace Stall 8 items with the 4 requested items
DELETE FROM public.items
WHERE stall_id = (SELECT id FROM public.stalls WHERE stall_number = 8);

INSERT INTO public.items (stall_id, item_name, short_description, price, is_available)
SELECT s.id, v.item_name, v.short_description, v.price, true
FROM public.stalls s
CROSS JOIN (
  VALUES
    ('Nameplates', 'Handcrafted wood & bamboo nameplate', 150.00),
    ('Fridge Magnets', 'Artisan wooden fridge magnet', 60.00),
    ('Keychain', 'Carved bamboo keychain', 45.00),
    ('Decor Items', 'Handcrafted wood & bamboo decor', 220.00)
) AS v(item_name, short_description, price)
WHERE s.stall_number = 8;

COMMIT;
