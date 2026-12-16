---
id: tenon-keto-bread
code: BLD-17245
name: Tenon Keto Bread
version: 0.1.0
description: Soy-isolate loaf bound with cottage cheese, parmesan and egg. No flour.
derived_from: null
vertical: food
slots: {}
formats:
  baked:
    inputs:
      - ref: ingredient/cottage-cheese
        qty: 250
        unit: g
        note: 1 cup
      - ref: ingredient/parmesan
        qty: 75
        unit: g
        note: 3/4 cup, grated
      - ref: ingredient/egg
        qty: 250
        unit: g
        note: About five large eggs
      - ref: ingredient/soy-protein-isolate
        qty: 250
        unit: g
        note: 1 cup
      - ref: ingredient/baking-soda
        qty: 2.5
        unit: g
        note: 1/2 tsp
      - ref: ingredient/baking-powder
        qty: 4
        unit: g
        note: 1 tsp
    steps:
      - op: 10
        action: Combine cottage cheese and parmesan. Break up the bigger curds as much as possible.
        equipment: [scale, bowl, spatula]
      - op: 20
        action: Add half of the eggs and fold in.
        equipment: [bowl, spatula]
      - op: 30
        action: Add the soy protein isolate and combine.
        equipment: [bowl, spatula]
      - op: 40
        action: Add the rest of the eggs, the baking soda and the baking powder. Combine.
        equipment: [bowl, spatula]
      - op: 50
        action: Pour into a lined loaf tin. Bake at 160 °C for 25 min.
        equipment: [oven, loaf tin]
        duration_s: 1500
        temp_c: 160
---

Soy, milk and egg allergens are inherited. Yield is input mass until baked mass is measured at the café.
