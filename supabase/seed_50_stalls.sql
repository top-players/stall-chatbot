-- ============================================================================
-- Seed All 50 Stalls (1–50) + Random Items for Stalls 6–50
-- Run this in the Supabase SQL Editor. Safe to run multiple times (idempotent).
-- ============================================================================

-- 1. UPSERT ALL 50 STALLS (1–50)
INSERT INTO public.stalls (stall_number, department_name, tagline, description, location)
VALUES
  (1, 'Computer Science', 'AI demos, mini bots & coding kits', 'Live AI demos, custom PCB kits, Arduino sensors, and student-built mini bots.', 'Hall A - Row 1, Booth 1'),
  (2, 'Electronics & Comm', 'IoT hardware & smart home gadgets', 'IoT starter kits, soldering workshops, smart home prototypes, and components.', 'Hall A - Row 1, Booth 2'),
  (3, 'Culinary Arts', 'Fresh fusion snacks & cold brews', 'Freshly prepared fusion snacks, chaat platters, wraps, and chilled beverages.', 'Food Court - Zone B, Counter 3'),
  (4, 'Fine Arts & Design', 'Handmade totes, mugs & live sketches', 'Handmade tote bags, custom portraits, ceramic mugs, and calligraphy bookmarks.', 'Pavilion C - Booth 4'),
  (5, 'Commerce & Startups', 'Student-founded eco goods & merch', 'Student-founded eco-notebooks, apparel, desk organizers, and gift combos.', 'Main Atrium - Stall 5'),
  (6, 'Mechanical Engg', 'CAD models & mini stirling engines', 'Precision 3D-printed gears, CAD showcases, and working mini engine models.', 'Hall A - Row 1, Booth 6'),
  (7, 'Biotechnology', 'Herbal care & plant tissue kits', 'Organic herbal balms, plant tissue culture demos, and eco-friendly sanitizers.', 'Hall B - Row 1, Booth 7'),
  (8, 'Civil Engineering', 'Sustainable bricks & bridge models', 'Earthquake-resistant bridge models, green concrete samples, and scale plans.', 'Hall A - Row 2, Booth 8'),
  (9, 'Physics & Optics', 'Laser mazes & prism experiments', 'Interactive optics kits, holographic films, and DIY telescope lenses.', 'Science Wing - Booth 9'),
  (10, 'Chemistry Lab', 'Bath bombs, soaps & crystal kits', 'Student-crafted glycerin soaps, crystal growing jars, and natural fragrances.', 'Science Wing - Booth 10'),
  (11, 'Mathematics Club', 'Brain teasers, Rubik cubes & puzzles', 'Wooden logic puzzles, speed-cubing challenges, and math strategy games.', 'Hall B - Row 1, Booth 11'),
  (12, 'Photography Club', 'Instant Polaroids & framed prints', 'Live portrait corner, vintage film prints, and campus photo postcards.', 'Pavilion C - Booth 12'),
  (13, 'Music & Audio', 'Custom guitar picks & vinyl merch', 'Acoustic jam corner, custom band stickers, and handmade instrument straps.', 'Stage Plaza - Booth 13'),
  (14, 'Fashion & Textiles', 'Block-printed scarves & scrunchies', 'Hand-dyed indigo stoles, upcycled denim pouches, and embroidered patches.', 'Pavilion C - Booth 14'),
  (15, 'Robotics Society', 'Battlebots & drone flight zone', 'FPV micro-drone demos, servo kits, and autonomous rover showcases.', 'Hall A - Row 2, Booth 15'),
  (16, 'Bakery & Pastry', 'Warm brownies, cookies & cupcakes', 'Freshly baked Belgian chocolate brownies, cinnamon rolls, and jar cakes.', 'Food Court - Zone B, Counter 16'),
  (17, 'Fresh Juice Bar', 'Cold-pressed juices & smoothies', 'Watermelon coolers, mango smoothies, and refreshing detox drinks.', 'Food Court - Zone B, Counter 17'),
  (18, 'South Indian Corner', 'Crispy dosas & filter coffee', 'Mini masala dosas, medu vada plates, and authentic brass-cup filter coffee.', 'Food Court - Zone B, Counter 18'),
  (19, 'Street Chaat Hub', 'Pani puri, bhel & samosa chaat', 'Tangy street-style chaat bowls prepared fresh with house chutneys.', 'Food Court - Zone B, Counter 19'),
  (20, 'Tea & Chai Lounge', 'Masala chai, kulhad tea & buns', 'Spiced ginger chai, cardamom tea, and toasted butter maska buns.', 'Food Court - Zone B, Counter 20'),
  (21, 'Literature & Zines', 'Indie poetry books & bookmarks', 'Student-authored zines, short story anthologies, and literary tote bags.', 'Library Lawn - Booth 21'),
  (22, 'Psychology Desk', 'Mindfulness cards & stress kits', 'Affirmation decks, fidget cubes, and guided 2-minute calm-down corners.', 'Hall B - Row 2, Booth 22'),
  (23, 'Environmental Club', 'Succulent pots & seed bombs', 'Terracotta mini succulents, wildflower seed balls, and bamboo straws.', 'Green Zone - Booth 23'),
  (24, 'Architecture Studio', 'Laser-cut lamps & desk models', 'Geometric wooden lampshades, miniature monuments, and sketchbooks.', 'Pavilion C - Booth 24'),
  (25, 'Gaming Arena', 'Retro arcade & indie game merch', 'Playable student indie games, pixel-art stickers, and tournament passes.', 'Main Atrium - Stall 25'),
  (26, 'Data Science Hub', 'Live data dashboards & AI stickers', 'Interactive sentiment polls, ML demos, and tech laptop sticker packs.', 'Hall A - Row 3, Booth 26'),
  (27, 'Cybersecurity Lab', 'Lockpicking puzzles & privacy tools', 'Ethical hacking challenges, RFID sleeves, and webcam privacy covers.', 'Hall A - Row 3, Booth 27'),
  (28, 'Astronomy Club', 'Star maps & solar viewing', 'Glow-in-the-dark constellation charts, space posters, and moon keychains.', 'Science Wing - Booth 28'),
  (29, 'Pottery & Ceramics', 'Handmade bowls, planters & trinkets', 'Kiln-fired ceramic ring dishes, mini planters, and painted coasters.', 'Pavilion C - Booth 29'),
  (30, 'Origami & Paper Art', '3D paper sculptures & gift boxes', 'Intricate origami cranes, pop-up greeting cards, and folded lamps.', 'Pavilion C - Booth 30'),
  (31, 'Fitness & Wellness', 'Protein bites & hydration mixes', 'Homemade oat energy balls, trail mix packs, and electrolyte coolers.', 'Sports Plaza - Booth 31'),
  (32, 'Sports Merchandise', 'Team jerseys, wristbands & caps', 'Event wristbands, sweatbands, water bottles, and custom sports badges.', 'Sports Plaza - Booth 32'),
  (33, '3D Printing Lab', 'Custom figurines & phone stands', 'On-demand 3D-printed phone holders, articulated dragons, and nameplates.', 'Hall A - Row 3, Booth 33'),
  (34, 'Handmade Jewelry', 'Beaded bracelets & clay earrings', 'Polymer clay earrings, braided friendship bands, and resin pendants.', 'Pavilion C - Booth 34'),
  (35, 'Candle & Aroma', 'Soy wax candles & reed diffusers', 'Hand-poured lavender, vanilla, and citrus soy candles in glass jars.', 'Main Atrium - Stall 35'),
  (36, 'Waffle & Crepe Co', 'Belgian waffles & Nutella crepes', 'Crispy golden waffles topped with dark chocolate, berries, and cream.', 'Food Court - Zone B, Counter 36'),
  (37, 'Momo & Dumpling Bar', 'Steamed & pan-fried momos', 'Classic veg, paneer, and spicy schezwan momos with red chili dip.', 'Food Court - Zone B, Counter 37'),
  (38, 'Ice Cream Rolls', 'Live rolled ice cream & sundaes', 'Hand-rolled oreo, mango, and brownie ice cream cups.', 'Food Court - Zone B, Counter 38'),
  (39, 'Sandwich & Grill', 'Club sandwiches & cheese paninis', 'Toasted pesto, corn-spinach, and grilled cheese sandwiches.', 'Food Court - Zone B, Counter 39'),
  (40, 'Popcorn & Snacks', 'Caramel popcorn & nacho cups', 'Freshly popped butter, cheese, and caramel popcorn tubs.', 'Food Court - Zone B, Counter 40'),
  (41, 'Calligraphy & Pens', 'Brush pens & custom nameplates', 'Hand-lettered framed quotes, wax-sealed envelopes, and art markers.', 'Library Lawn - Booth 41'),
  (42, 'Crochet & Knitcraft', 'Amigurumi plushies & coasters', 'Cute crocheted keychains, flower bouquets, and cup coasters.', 'Pavilion C - Booth 42'),
  (43, 'Resin Art Studio', 'Pressed-flower keychains & trays', 'Glossy epoxy resin bookmarks, coasters, and alphabet keychains.', 'Pavilion C - Booth 43'),
  (44, 'Board Game Cafe', 'Mini card games & dice sets', 'Custom trivia decks, tabletop dice pouches, and 15-minute play passes.', 'Main Atrium - Stall 44'),
  (45, 'Vintage Book Swap', 'Pre-loved novels & comics', 'Curated fiction, graphic novels, and mystery book bundles.', 'Library Lawn - Booth 45'),
  (46, 'Pet Care & Treats', 'Bandanas & organic pet biscuits', 'Handmade dog bandanas, catnip toys, and healthy oat pet treats.', 'Green Zone - Booth 46'),
  (47, 'Solar & Green Tech', 'Mini solar fans & power demos', 'Portable solar USB chargers, desk fans, and clean energy kits.', 'Hall B - Row 2, Booth 47'),
  (48, 'Language & Culture', 'Cultural souvenirs & pins', 'Origami fans, calligraphy scrolls, and international snack packs.', 'Main Atrium - Stall 48'),
  (49, 'Alumni Showcase', 'Startup demos & career guides', 'Alumni-built products, mentorship signups, and branded notebooks.', 'Main Atrium - Stall 49'),
  (50, 'Event Help & Souvenirs', 'Official event tees, mugs & maps', 'Official fest t-shirts, commemorative mugs, lanyards, and tote bags.', 'Main Entrance - Stall 50')
ON CONFLICT (stall_number) DO UPDATE SET
  department_name = EXCLUDED.department_name,
  tagline = EXCLUDED.tagline,
  description = EXCLUDED.description,
  location = EXCLUDED.location;

-- 2. GENERATE 4 RANDOM ITEMS PER STALL FOR STALLS 6–50
--    (Stalls 1–5 already have their custom sample items from schema.sql)
WITH item_templates(slot, item_name, short_description, base_price) AS (
  VALUES
    (1, 'Signature Starter Pack', 'Curated best-seller bundle from this booth', 120.00),
    (2, 'Custom Souvenir Keychain', 'Limited-edition event keepsake', 45.00),
    (3, 'Workshop / Demo Pass', 'Hands-on 15-minute interactive session', 80.00),
    (4, 'Deluxe Gift Combo', 'Premium combo pack with event sticker', 240.00),
    (5, 'Eco Tote & Badge Set', 'Reusable cotton pouch with enamel pin', 150.00),
    (6, 'Mini Collectible Item', 'Pocket-sized handcrafted booth special', 60.00)
),
stalls_to_seed AS (
  SELECT id, stall_number, department_name
  FROM public.stalls
  WHERE stall_number BETWEEN 6 AND 50
),
generated_items AS (
  SELECT
    s.id AS stall_id,
    s.department_name || ' — ' || t.item_name AS item_name,
    t.short_description,
    ROUND((t.base_price + ((s.stall_number * 7 + t.slot * 13) % 90))::numeric, 2) AS price,
    ((s.stall_number + t.slot) % 7 <> 0) AS is_available
  FROM stalls_to_seed s
  JOIN item_templates t
    ON t.slot IN (
      ((s.stall_number) % 6) + 1,
      ((s.stall_number + 1) % 6) + 1,
      ((s.stall_number + 2) % 6) + 1,
      ((s.stall_number + 3) % 6) + 1
    )
)
INSERT INTO public.items (stall_id, item_name, short_description, price, is_available)
SELECT g.stall_id, g.item_name, g.short_description, g.price, g.is_available
FROM generated_items g
WHERE NOT EXISTS (
  SELECT 1 FROM public.items i
  WHERE i.stall_id = g.stall_id AND i.item_name = g.item_name
);
