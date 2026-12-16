---
id: tenon-burnt-yogurt-cake
code: BLD-17242
name: Tenon Burnt Yogurt Cake
version: 0.1.0
description: Baked yogurt cake from plain yogurt, egg, almond flour and whey gainer, sweetened with honey. Served with a 2:1:1 berry cream sauce.
derived_from: null
vertical: food
slots: {}
formats:
  baked:
    inputs:
      - ref: ingredient/plain-yogurt
        qty: 240
        unit: g
      - ref: ingredient/egg
        qty: 150
        unit: g
        note: About three large eggs
      - ref: ingredient/full-fat-milk
        qty: 62
        unit: g
        note: 60 ml
      - ref: ingredient/honey
        qty: 50
        unit: g
      - ref: ingredient/almond-flour
        qty: 85
        unit: g
      - ref: ingredient/whey-gainer
        qty: 85
        unit: g
        note: Myprotein Impact Whey Gainer
      - ref: ingredient/baking-powder
        qty: 4
        unit: g
        note: 1 tsp
      - ref: ingredient/baking-soda
        qty: 2.5
        unit: g
        note: 1/2 tsp
      - ref: ingredient/vanilla-extract
        qty: 8
        unit: g
        note: 2 tsp vanilla essence
      - ref: ingredient/salt
        qty: 0.5
        unit: g
        note: Pinch
    steps:
      - op: 10
        action: Combine almond flour, whey gainer, baking powder, baking soda and salt. Set aside.
        equipment: [scale, bowl]
      - op: 20
        action: In a second bowl, mix in the yogurt, milk, honey, eggs and vanilla one by one.
        equipment: [bowl, whisk]
      - op: 30
        action: Fold the dry ingredients into the wet mixture.
        equipment: [spatula]
      - op: 40
        action: Mix the batter for 10 s.
        equipment: [whisk]
        duration_s: 10
      - op: 50
        action: Pour the batter into the tin and bake at 175 °C.
        equipment: [oven, cake tin]
        temp_c: 175
      - op: 60
        action: Serve with the 2:1:1 berry cream sauce.
---

Whole-cake nutrition until the café locks slice mass and measures bake yield (input mass; the berry cream sauce is not included). The owner's method gives no bake time and does not say what the three parts of the 2:1:1 berry cream sauce are; both are to be confirmed. Milk, egg, tree nut, soy and gluten allergens are inherited (soy and gluten from the whey gainer).
