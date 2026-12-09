-- ============================================================================
-- Migration: 20261209_add_service_and_karigar_bazaar_stores.sql
-- Purpose:   Add parent_store_id & description to stores, and seed service
--            stalls (1, 2) + Karigar Bazaar stalls (3, 4, 5) with subheadings.
-- Engine:    PostgreSQL (Supabase)
-- Note:      Assumes stores.id is BIGINT (if UUID in your DB, change BIGINT
--            on parent_store_id below to UUID before running).
-- ============================================================================

BEGIN;

-- STEP 2: Add two nullable columns to stores
ALTER TABLE public.stores
  ADD COLUMN IF NOT EXISTS parent_store_id BIGINT REFERENCES public.stores(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS description TEXT;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'chk_stores_parent_not_self'
  ) THEN
    ALTER TABLE public.stores
      ADD CONSTRAINT chk_stores_parent_not_self
      CHECK (parent_store_id IS NULL OR parent_store_id <> id);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_stores_parent_store_id
  ON public.stores (parent_store_id);

-- STEP 3: Seed data (do not overwrite existing stall numbers)
-- Keep all text exact; only capitalize first letter of each subheading.
INSERT INTO public.stores (stall_number, name, parent_store_id, description)
VALUES
  (
    1,
    'Bank and Cash Counter',
    NULL,
    NULL
  ),
  (
    2,
    'Customer Care',
    NULL,
    NULL
  ),
  (
    3,
    'Stall 3 (name pending)',
    (SELECT id FROM public.stores WHERE name = 'Karigar Bazaar' ORDER BY stall_number LIMIT 1),
    'embroidery, poips, and jewelry'
  ),
  (
    4,
    'Stall 4 (name pending)',
    (SELECT id FROM public.stores WHERE name = 'Karigar Bazaar' ORDER BY stall_number LIMIT 1),
    'gift packaging, envelope, or scented candles'
  ),
  (
    5,
    'Stall 5 (name pending)',
    (SELECT id FROM public.stores WHERE name = 'Karigar Bazaar' ORDER BY stall_number LIMIT 1),
    'work with wood and bamboo'
  )
ON CONFLICT (stall_number) DO NOTHING;

-- Set parent_store_id on existing rows 3, 4, 5 only where it is currently NULL
UPDATE public.stores
SET parent_store_id = (
  SELECT id FROM public.stores WHERE name = 'Karigar Bazaar' ORDER BY stall_number LIMIT 1
)
WHERE stall_number IN (3, 4, 5)
  AND parent_store_id IS NULL
  AND id <> (
    SELECT id FROM public.stores WHERE name = 'Karigar Bazaar' ORDER BY stall_number LIMIT 1
  );

-- Subheadings for Stall 2 (Customer Care)
INSERT INTO public.store_subheadings (store_id, position, title)
SELECT s.id, v.position, v.title
FROM public.stores s
CROSS JOIN (
  VALUES
    (1, 'Tourguide'),
    (2, 'Lost and Found'),
    (3, 'Stall Mitra')
) AS v(position, title)
WHERE s.stall_number = 2
  AND NOT EXISTS (
    SELECT 1
    FROM public.store_subheadings sh
    WHERE sh.store_id = s.id AND sh.position = v.position
  );

-- Subheadings for Stall 5
INSERT INTO public.store_subheadings (store_id, position, title)
SELECT s.id, v.position, v.title
FROM public.stores s
CROSS JOIN (
  VALUES
    (1, 'Nameplates'),
    (2, 'Fridge Magnets'),
    (3, 'Keychain'),
    (4, 'Decor Items')
) AS v(position, title)
WHERE s.stall_number = 5
  AND NOT EXISTS (
    SELECT 1
    FROM public.store_subheadings sh
    WHERE sh.store_id = s.id AND sh.position = v.position
  );

COMMIT;
