-- ============================================================================
-- Step 3: Stall Information Chatbot — Supabase Schema, RLS & Seed Data
-- Run this entire script in the Supabase SQL Editor.
-- Safe to re-run on both a fresh project and an existing database.
-- ============================================================================

-- 1. TABLES
-- ----------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.stalls (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  stall_number INTEGER NOT NULL UNIQUE CHECK (stall_number BETWEEN 1 AND 50),
  department_name TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  location TEXT NOT NULL DEFAULT ''
);

-- Ensure columns exist if upgrading an earlier table version
ALTER TABLE public.stalls
  ADD COLUMN IF NOT EXISTS tagline TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS public.items (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  stall_id BIGINT NOT NULL REFERENCES public.stalls(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  short_description TEXT NOT NULL DEFAULT '',
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  is_available BOOLEAN NOT NULL DEFAULT TRUE
);

ALTER TABLE public.items
  ADD COLUMN IF NOT EXISTS short_description TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS public.fallback_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  query_text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for fast lookups
CREATE INDEX IF NOT EXISTS idx_stalls_stall_number ON public.stalls (stall_number);
CREATE INDEX IF NOT EXISTS idx_items_stall_id ON public.items (stall_id);
CREATE INDEX IF NOT EXISTS idx_items_price ON public.items (price);

-- 2. ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------

ALTER TABLE public.stalls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fallback_logs ENABLE ROW LEVEL SECURITY;

-- Public Read-Only for stalls & items
DROP POLICY IF EXISTS "Allow public read access on stalls" ON public.stalls;
CREATE POLICY "Allow public read access on stalls"
  ON public.stalls
  FOR SELECT
  TO anon
  USING (true);

DROP POLICY IF EXISTS "Allow public read access on items" ON public.items;
CREATE POLICY "Allow public read access on items"
  ON public.items
  FOR SELECT
  TO anon
  USING (true);

-- Public Insert-Only for fallback_logs
DROP POLICY IF EXISTS "Allow public insert access on fallback_logs" ON public.fallback_logs;
CREATE POLICY "Allow public insert access on fallback_logs"
  ON public.fallback_logs
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 3. SAMPLE DATA (5 Stalls with 4–6 Items Each)
-- ----------------------------------------------------------------------------

INSERT INTO public.stalls (stall_number, department_name, tagline, description, location)
VALUES
  (1, 'Computer Science', 'AI demos, mini bots & coding kits', 'Live AI demos, custom PCB kits, Arduino sensors, and student-built mini bots.', 'Hall A - Row 1, Left Wing'),
  (2, 'Electronics & Comm', 'IoT hardware & smart home gadgets', 'IoT starter kits, soldering workshops, smart home prototypes, and components.', 'Hall A - Row 1, Center'),
  (3, 'Culinary Arts', 'Fresh fusion snacks & cold brews', 'Freshly prepared fusion snacks, chaat platters, wraps, and chilled beverages.', 'Food Court - Zone B, Counter 3'),
  (4, 'Fine Arts & Design', 'Handmade totes, mugs & live sketches', 'Handmade tote bags, custom portraits, ceramic mugs, and calligraphy bookmarks.', 'Pavilion C - Booth 4'),
  (5, 'Commerce & Startups', 'Student-founded eco goods & merch', 'Student-founded eco-notebooks, apparel, desk organizers, and gift combos.', 'Main Atrium - Stall 5')
ON CONFLICT (stall_number) DO UPDATE SET
  department_name = EXCLUDED.department_name,
  tagline = EXCLUDED.tagline,
  description = EXCLUDED.description,
  location = EXCLUDED.location;

-- Upsert sample items with short_description
WITH sample_items (stall_number, item_name, short_description, price, is_available) AS (
  VALUES
    -- Stall 1: Computer Science (5 items)
    (1, 'Arduino Uno Starter Kit', 'Board, USB cable, breadboard & jumper wires', 450.00, true),
    (1, 'Ultrasonic Sensor Module', 'HC-SR04 distance sensor for robotics projects', 80.00, true),
    (1, 'AI Prompt Engineering Zine', 'Pocket guide to writing better AI prompts', 50.00, true),
    (1, 'Custom 3D Printed Keychain', 'PLA keychain printed live at the booth', 60.00, true),
    (1, 'Line Follower Bot Kit', 'Complete 2-wheel autonomous bot chassis kit', 650.00, false),

    -- Stall 2: Electronics & Comm (5 items)
    (2, 'ESP32 Wi-Fi Dev Board', 'Dual-core microcontroller with Wi-Fi & BLE', 320.00, true),
    (2, 'Breadboard & Jumper Pack', '830-point solderless board with 65 wires', 120.00, true),
    (2, 'LED Matrix Mini Display', '8x8 programmable red LED matrix module', 180.00, true),
    (2, 'USB-C Soldering Iron', 'Compact temperature-controlled soldering pen', 550.00, true),
    (2, 'Smart Plant Moisture Sensor', 'Capacitive soil sensor with buzzer alert', 140.00, false),

    -- Stall 3: Culinary Arts (6 items)
    (3, 'Crispy Paneer Wrap', 'Spiced grilled paneer in a toasted tortilla', 90.00, true),
    (3, 'Loaded Masala Fries', 'Crispy fries tossed in house chaat masala', 70.00, true),
    (3, 'Classic Cold Coffee', 'Chilled espresso blended with creamy milk', 60.00, true),
    (3, 'Mint Lemon Cooler', 'Freshly muddled mint & sparkling lime', 40.00, true),
    (3, 'Choco Lava Cupcake', 'Warm chocolate cake with molten fudge center', 55.00, true),
    (3, 'Peri-Peri Nachos Bowl', 'Corn chips topped with salsa & cheese dip', 110.00, false),

    -- Stall 4: Fine Arts & Design (5 items)
    (4, 'Hand-Painted Tote Bag', '100% cotton canvas bag with botanical art', 220.00, true),
    (4, 'Calligraphy Name Bookmark', 'Personalized brush-lettered card bookmark', 30.00, true),
    (4, 'Glazed Ceramic Coffee Mug', 'Wheel-thrown stoneware mug, 300ml', 250.00, true),
    (4, 'Live 10-Min Sketch Portrait', 'Quick charcoal & ink portrait on A5 paper', 150.00, true),
    (4, 'Watercolor Postcard Set', 'Pack of 4 original hand-painted postcards', 100.00, true),

    -- Stall 5: Commerce & Startups (4 items)
    (5, 'Recycled Kraft Notebook', 'A5 dotted journal with 120 recycled pages', 75.00, true),
    (5, 'Minimalist Event Hoodie', 'Soft cotton fleece hoodie in navy or black', 499.00, true),
    (5, 'Bamboo Desk Organizer', 'Eco-friendly phone & pen stand for desks', 280.00, true),
    (5, 'Eco Pen & Badge Combo', 'Seed-paper pen paired with an enamel pin', 45.00, true)
)
INSERT INTO public.items (stall_id, item_name, short_description, price, is_available)
SELECT s.id, si.item_name, si.short_description, si.price, si.is_available
FROM sample_items si
JOIN public.stalls s ON s.stall_number = si.stall_number
WHERE NOT EXISTS (
  SELECT 1 FROM public.items i
  WHERE i.stall_id = s.id AND i.item_name = si.item_name
);

-- Update short_description on any pre-existing sample rows
UPDATE public.items i
SET short_description = v.short_description
FROM (
  VALUES
    (1, 'Arduino Uno Starter Kit', 'Board, USB cable, breadboard & jumper wires'),
    (1, 'Ultrasonic Sensor Module', 'HC-SR04 distance sensor for robotics projects'),
    (1, 'AI Prompt Engineering Zine', 'Pocket guide to writing better AI prompts'),
    (1, 'Custom 3D Printed Keychain', 'PLA keychain printed live at the booth'),
    (1, 'Line Follower Bot Kit', 'Complete 2-wheel autonomous bot chassis kit'),
    (2, 'ESP32 Wi-Fi Dev Board', 'Dual-core microcontroller with Wi-Fi & BLE'),
    (2, 'Breadboard & Jumper Pack', '830-point solderless board with 65 wires'),
    (2, 'LED Matrix Mini Display', '8x8 programmable red LED matrix module'),
    (2, 'USB-C Soldering Iron', 'Compact temperature-controlled soldering pen'),
    (2, 'Smart Plant Moisture Sensor', 'Capacitive soil sensor with buzzer alert'),
    (3, 'Crispy Paneer Wrap', 'Spiced grilled paneer in a toasted tortilla'),
    (3, 'Loaded Masala Fries', 'Crispy fries tossed in house chaat masala'),
    (3, 'Classic Cold Coffee', 'Chilled espresso blended with creamy milk'),
    (3, 'Mint Lemon Cooler', 'Freshly muddled mint & sparkling lime'),
    (3, 'Choco Lava Cupcake', 'Warm chocolate cake with molten fudge center'),
    (3, 'Peri-Peri Nachos Bowl', 'Corn chips topped with salsa & cheese dip'),
    (4, 'Hand-Painted Tote Bag', '100% cotton canvas bag with botanical art'),
    (4, 'Calligraphy Name Bookmark', 'Personalized brush-lettered card bookmark'),
    (4, 'Glazed Ceramic Coffee Mug', 'Wheel-thrown stoneware mug, 300ml'),
    (4, 'Live 10-Min Sketch Portrait', 'Quick charcoal & ink portrait on A5 paper'),
    (4, 'Watercolor Postcard Set', 'Pack of 4 original hand-painted postcards'),
    (5, 'Recycled Kraft Notebook', 'A5 dotted journal with 120 recycled pages'),
    (5, 'Minimalist Event Hoodie', 'Soft cotton fleece hoodie in navy or black'),
    (5, 'Bamboo Desk Organizer', 'Eco-friendly phone & pen stand for desks'),
    (5, 'Eco Pen & Badge Combo', 'Seed-paper pen paired with an enamel pin')
) AS v(stall_number, item_name, short_description)
JOIN public.stalls s ON s.stall_number = v.stall_number
WHERE i.stall_id = s.id AND i.item_name = v.item_name AND i.short_description = '';

-- ============================================================================
-- 4. TEMPLATE FOR ADDING ALL 50 STALLS & THEIR ITEMS
-- ============================================================================
-- Option A: Bulk SQL Insert (Add rows 6..50 and run in SQL Editor)
--
-- INSERT INTO public.stalls (stall_number, department_name, tagline, description, location)
-- VALUES
--   (6, 'Mechanical Engg', 'CAD models & mini engines', '3D CAD prototypes and stirling engine demos.', 'Hall A - Row 2'),
--   (7, 'Biotechnology', 'Herbal care & plant kits', 'Plant tissue culture demos and organic sanitizers.', 'Hall B - Row 1')
--   -- ... continue up to stall_number 50
-- ON CONFLICT (stall_number) DO UPDATE SET
--   department_name = EXCLUDED.department_name,
--   tagline = EXCLUDED.tagline,
--   description = EXCLUDED.description,
--   location = EXCLUDED.location;
--
-- Option B: CSV Import via Supabase Table Editor
-- 1. stalls.csv header:
--    stall_number,department_name,tagline,description,location
--    6,Mechanical Engg,CAD models & mini engines,3D CAD prototypes,Hall A - Row 2
--
-- 2. items.csv header (match `stall_id` to the `id` in `stalls`):
--    stall_id,item_name,short_description,price,is_available
--    6,Mini Metal Gear Keychain,CNC-machined steel keychain,95.00,true
-- ============================================================================
