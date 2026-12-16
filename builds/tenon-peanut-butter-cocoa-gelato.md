---
id: tenon-peanut-butter-cocoa-gelato
code: BLD-17244
name: Tenon Peanut Butter and Cocoa Gelato
version: 0.1.0
description: Peanut butter and cocoa gelato on a whey protein, water and heavy cream base. Designed for a home Creami or similar on the gelato cycle.
derived_from: null
vertical: food
slots: {}
formats:
  ice_cream:
    inputs:
      - ref: ingredient/whey-concentrate
        qty: 80
        unit: g
        note: "80 (unit not given in source; read as grams)"
      - ref: ingredient/peanut-butter
        qty: 30
        unit: g
      - ref: ingredient/cocoa
        qty: 30
        unit: g
      - ref: ingredient/water
        qty: 296
        unit: g
        note: "10 fl oz"
      - ref: ingredient/heavy-cream
        qty: 59
        unit: g
        note: "2 fl oz"
    steps:
      - op: 10
        action: Combine the whey, peanut butter, cocoa, water and heavy cream until smooth.
        equipment: [scale, blender]
      - op: 20
        action: Process in a Creami or similar on the gelato cycle (single spin), then re-spin once.
        equipment: [ice cream maker]
---

Batch makes about one Creami pint. For a soy version, replace the water with the soy equivalent using our usual ratio. The owner's method goes straight from combining to the gelato cycle and gives no freezing or resting step; confirm how the base is frozen before spinning. Peanut allergen is inherited from the peanut butter; milk allergen from the whey and cream.
