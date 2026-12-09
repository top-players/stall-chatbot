-- ============================================================================
-- Verification Tests: 20261209_test_service_and_karigar_bazaar_stores.sql
-- Run in SQL Editor after applying 20261209_add_service_and_karigar_bazaar_stores.sql.
-- ============================================================================

-- 1. Confirm parent links (Stalls 1 & 2 = NULL; Stalls 3, 4, 5 = Karigar Bazaar)
SELECT s.stall_number, s.name, p.stall_number AS parent_stall, p.name AS parent_name
FROM public.stores s
LEFT JOIN public.stores p ON p.id = s.parent_store_id
WHERE s.stall_number IN (1, 2, 3, 4, 5)
ORDER BY s.stall_number;

-- 2. Confirm subheading counts (1=0, 2=3, 3=0, 4=0, 5=4)
SELECT s.stall_number, COUNT(sh.id) AS subheading_count
FROM public.stores s
LEFT JOIN public.store_subheadings sh ON sh.store_id = s.id
WHERE s.stall_number IN (1, 2, 3, 4, 5)
GROUP BY s.stall_number
ORDER BY s.stall_number;

-- 3. Join stores, parent, and store_subheadings ordered by stall_number and position
SELECT s.stall_number, s.name, p.stall_number AS parent_stall, s.description, sh.position, sh.title
FROM public.stores s
LEFT JOIN public.stores p ON p.id = s.parent_store_id
LEFT JOIN public.store_subheadings sh ON sh.store_id = s.id
ORDER BY s.stall_number, sh.position;

-- 4. Negative test: self-referencing parent_store_id = id MUST FAIL
--    (Uncomment and run alone to verify constraint violation)
-- UPDATE public.stores SET parent_store_id = id WHERE stall_number = 3;

-- 5. Transactional delete of parent store -> confirm ON DELETE SET NULL, then ROLLBACK
BEGIN;
  DELETE FROM public.stores WHERE name = 'Karigar Bazaar';
  SELECT stall_number, name, parent_store_id
  FROM public.stores
  WHERE stall_number IN (3, 4, 5)
  ORDER BY stall_number;
ROLLBACK;
