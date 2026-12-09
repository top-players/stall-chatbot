-- ============================================================================
-- Rollback: 20261209_add_karigar_bazaar_stores_rollback.sql
-- Purpose:  Cleanly revert 20261209_add_karigar_bazaar_stores.sql
--           without altering stalls 1, 2, or 3 or their subheadings.
-- ============================================================================

BEGIN;

-- 1. Delete subheadings for stalls 6, 7, and 8
DELETE FROM public.store_subheadings
WHERE store_id IN (
  SELECT id FROM public.stores WHERE stall_number IN (6, 7, 8)
);

-- 2. Delete stores 6, 7, and 8
DELETE FROM public.stores
WHERE stall_number IN (6, 7, 8);

-- 3. Drop index, check constraint, and added columns
DROP INDEX IF EXISTS public.idx_stores_parent_store_id;

ALTER TABLE public.stores
  DROP CONSTRAINT IF EXISTS chk_stores_parent_not_self;

ALTER TABLE public.stores
  DROP COLUMN IF EXISTS parent_store_id,
  DROP COLUMN IF EXISTS description;

COMMIT;
