---
id: tenon-date-and-nut-cake
code: BLD-17241
name: Tenon Date and Nut Cake
version: 0.1.0
description: Almond-flour and whey cake sweetened with soaked, blended dates, folded with pistachios, walnuts, chopped dates and raisins. Café bake with no refined sugar.
derived_from: null
vertical: food
slots: {}
formats:
  baked:
    inputs:
      - ref: ingredient/dates
        qty: 225
        unit: g
        note: Lulu dates, pitted. Soaked and blended into the batter
      - ref: ingredient/water
        qty: 240
        unit: g
        temp_c: 100
        note: 240 ml boiling water for soaking the dates
      - ref: ingredient/butter
        qty: 75
        unit: g
        note: Room temperature
      - ref: ingredient/vanilla-extract
        qty: 8
        unit: g
        note: 2 tsp vanilla essence
      - ref: ingredient/egg
        qty: 150
        unit: g
        note: About three large eggs, room temperature
      - ref: ingredient/almond-flour
        qty: 85
        unit: g
      - ref: ingredient/whey-concentrate
        qty: 85
        unit: g
        note: Nature's Nutrition instant whey concentrate, unflavoured
      - ref: ingredient/flaxseed-meal
        qty: 40
        unit: g
      - ref: ingredient/baking-powder
        qty: 6
        unit: g
        note: 1 1/2 tsp
      - ref: ingredient/baking-soda
        qty: 5
        unit: g
        note: 1 tsp
      - ref: ingredient/pistachio
        qty: 80
        unit: g
      - ref: ingredient/walnut
        qty: 40
        unit: g
      - ref: ingredient/dates
        qty: 50
        unit: g
        note: Pitted, chopped. Mix-in, separate from the soaked dates
      - ref: ingredient/raisins
        qty: 30
        unit: g
      - ref: ingredient/salt
        qty: 1.5
        unit: g
        note: 1/4 tsp sea salt
    steps:
      - op: 10
        action: Preheat the oven to 160 °C.
        equipment: [oven]
        temp_c: 160
      - op: 20
        action: Pour the boiling water over the soaking dates and set aside for about 5 min.
        equipment: [kettle, bowl]
        duration_s: 300
        temp_c: 100
      - op: 30
        action: Cream the butter, then beat in the eggs, vanilla and salt.
        equipment: [bowl, mixer]
      - op: 40
        action: Sift in the almond flour, whey, flax meal and baking powder.
        equipment: [sieve, spatula]
      - op: 50
        action: Blend the dates with their soaking water and stir in the baking soda.
        equipment: [blender]
      - op: 60
        action: Fold the date mixture into the batter to combine.
        equipment: [spatula]
      - op: 70
        action: Add the pistachios, walnuts, chopped dates and raisins and fold to combine.
        equipment: [spatula]
      - op: 80
        action: Pour into the cake tin. Bake at 160 °C for 18–20 min.
        equipment: [oven, cake tin]
        duration_s: 1200
        temp_c: 160
---

Owner recipe. Nutrition is for the whole cake as mixed (input mass). Yield method is sum of inputs until the café measures baked mass; the soaking water is counted as an input and moisture loss is not yet measured. Egg, milk (butter, whey) and tree_nut (almond, pistachio, walnut) allergens are inherited. The owner's method reads "Preheat to 350 F / 160 C"; 350 °F is about 177 °C, so the steps record 160 °C as written and the oven temperature is to be confirmed.
