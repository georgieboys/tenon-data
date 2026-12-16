---
id: tenon-seed-bread
code: BLD-17246
name: Tenon Seed Bread
version: 0.1.0
description: Flourless seed loaf built on blended green peas, egg and almond flour, studded with sunflower and pumpkin seeds, olives and sun-dried tomatoes. Gluten-free savoury café bread.
derived_from: null
vertical: food
slots: {}
formats:
  baked:
    inputs:
      - ref: ingredient/green-peas
        qty: 250
        unit: g
      - ref: ingredient/almond-flour
        qty: 125
        unit: g
      - ref: ingredient/egg
        qty: 150
        unit: g
        note: About three large eggs
      - ref: ingredient/sunflower-seed
        qty: 50
        unit: g
      - ref: ingredient/flaxseed-meal
        qty: 50
        unit: g
      - ref: ingredient/pumpkin-seed
        qty: 40
        unit: g
      - ref: ingredient/olive
        qty: 30
        unit: g
      - ref: ingredient/sun-dried-tomatoes
        qty: 30
        unit: g
      - ref: ingredient/chia
        qty: 12
        unit: g
        note: 1 tbsp
      - ref: ingredient/psyllium-husk
        qty: 4
        unit: g
        note: 1 tsp
      - ref: ingredient/baking-powder
        qty: 4
        unit: g
        note: 1 tsp
      - ref: ingredient/baking-soda
        qty: 0.6
        unit: g
        note: 1/8 tsp
    steps:
      - op: 10
        action: Blend the peas and eggs until smooth.
        equipment: [scale, blender]
      - op: 20
        action: Stir chia and flax meal into the pea mixture. Let it sit for a bit to hydrate.
        equipment: [bowl, spatula]
      - op: 30
        action: Add the sunflower and pumpkin seeds, almond flour, olives, sun-dried tomatoes, psyllium husk, baking powder and baking soda. Combine.
        equipment: [bowl, spatula]
      - op: 40
        action: Transfer to a lined loaf tin. Bake at 170 °C for 60 min for a non-crumbly loaf with a very thick crust, or at 180 °C for 45 min for a crumblier loaf with a more bread-like crust.
        equipment: [oven, loaf tin]
        temp_c: 170
        duration_s: 3600
---

Owner's two bake options: 170 °C for 60 minutes (not crumbly, very thick crust) or 180 °C for 45 minutes (crumbly, more bread-like crust). The structured step records the 170 °C / 60 min option. Egg and tree_nut allergens inherited. Nutrition is for the whole loaf as mixed (input mass; moisture loss not yet measured).
