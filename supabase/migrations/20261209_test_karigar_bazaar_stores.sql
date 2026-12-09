-- ============================================================================
-- Verification Tests: 20261209_test_karigar_bazaar_stores.sql
-- Run these checks in the SQL Editor after applying the migration.
-- ============================================================================

-- 1. Confirm total stores = 6 and stalls 6, 7, 8 have parent stall 3
SELECT COUNT(*) AS total_stores FROM public.stores;

-- 2. Confirm subheading counts per stall (1=0, 2=2, 3=5, 6=0, 7=0, 8=4; total=11)
SELECT s.stall_number, COUNT(sh.id) AS subheading_count
FROM public.stores s
LEFT JOIN public.store_subheadings sh ON sh.store_id = s.id
GROUP BY s.stall_number
ORDER BY s.stall_number;

-- 3. Confirm parent links and stall 8 subheading order
SELECT s.stall_number, s.name, p.stall_number AS parent_stall, s.description, sh.position, sh.title
FROM public.stores s
LEFT JOIN public.stores p ON p.id = s.parent_store_id
LEFT JOIN public.store_subheadings sh ON sh.store_id = s.id
ORDER BY s.stall_number, sh.position;

-- 4. Negative test: self-referencing parent_store_id = id MUST FAIL
--    (Uncomment and run alone to verify constraint violation)
-- UPDATE public.stores SET parent_store_id = id WHERE stall_number = 6;

-- 5. Delete stall 3 inside a transaction and verify ON DELETE SET NULL, then ROLLBACK
BEGIN;
  DELETE FROM public.stores WHERE stall_number = 3;
  SELECT stall_number, name, parent_store_id
  FROM public.stores
  WHERE stall_number IN (6, 7, 8)
  ORDER BY stall_number;
ROLLBACK;
