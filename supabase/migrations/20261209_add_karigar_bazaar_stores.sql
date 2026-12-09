-- ============================================================================
-- Migration: 20261209_add_karigar_bazaar_stores.sql
-- Purpose:   Add parent_store_id & description to stores, and seed stalls
--            6, 7, and 8 under Karigar Bazaar (stall 3) + stall 8 subheadings.
-- Engine:    PostgreSQL (Supabase)
-- Note:      Assumes stores.id is BIGINT (if UUID in your DB, change BIGINT
--            on parent_store_id below to UUID before running).
-- ============================================================================

BEGIN;

-- Step 2: Add two nullable columns to stores
ALTER TABLE public.stores
  ADD COLUMN IF NOT EXISTS parent_store_id BIGINT REFERENCES public.stores(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS description TEXT;

-- Self-reference check constraint (idempotent via pg_constraint check)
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

-- Step 3: Insert seed data (stalls 6, 7, 8 under parent stall 3)
-- Stall names 6, 7, 8 are placeholders marked for client replacement.
-- Text kept verbatim; only subheading first letters are capitalized.
INSERT INTO public.stores (stall_number, name, parent_store_id, description)
VALUES
  (
    6,
    'Stall 6 (name pending)',
    (SELECT id FROM public.stores WHERE stall_number = 3),
    'embroidery, poips, and jewelry'
  ),
  (
    7,
    'Stall 7 (name pending)',
    (SELECT id FROM public.stores WHERE stall_number = 3),
    'gift packaging, envelope, or scented candles'
  ),
  (
    8,
    'Stall 8 (name pending)',
    (SELECT id FROM public.stores WHERE stall_number = 3),
    'work with wood and bamboo'
  )
ON CONFLICT (stall_number) DO NOTHING;

-- If stalls 6, 7, or 8 already existed with NULL parent_store_id, link to stall 3
UPDATE public.stores
SET parent_store_id = (SELECT id FROM public.stores WHERE stall_number = 3)
WHERE stall_number IN (6, 7, 8)
  AND parent_store_id IS NULL;

-- Insert subheadings for stall 8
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
WHERE s.stall_number = 8
  AND NOT EXISTS (
    SELECT 1
    FROM public.store_subheadings sh
    WHERE sh.store_id = s.id AND sh.position = v.position
  );

COMMIT;
