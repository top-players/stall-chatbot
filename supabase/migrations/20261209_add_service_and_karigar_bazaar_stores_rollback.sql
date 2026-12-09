-- ============================================================================
-- Rollback: 20261209_add_service_and_karigar_bazaar_stores_rollback.sql
-- Purpose:  Revert 20261209_add_service_and_karigar_bazaar_stores.sql
--           without altering any other stalls or subheadings.
-- ============================================================================

BEGIN;

-- 1. Delete subheadings for stalls 1..5 added by this migration
DELETE FROM public.store_subheadings
WHERE store_id IN (
  SELECT id FROM public.stores WHERE stall_number IN (1, 2, 3, 4, 5)
);

-- 2. Delete stalls 1..5
DELETE FROM public.stores
WHERE stall_number IN (1, 2, 3, 4, 5);

-- 3. Drop index, check constraint, and added columns
DROP INDEX IF EXISTS public.idx_stores_parent_store_id;

ALTER TABLE public.stores
  DROP CONSTRAINT IF EXISTS chk_stores_parent_not_self;

ALTER TABLE public.stores
  DROP COLUMN IF EXISTS parent_store_id,
  DROP COLUMN IF EXISTS description;

COMMIT;
