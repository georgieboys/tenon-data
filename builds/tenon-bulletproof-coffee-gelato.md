---
id: tenon-bulletproof-coffee-gelato
code: BLD-17243
name: Tenon Bulletproof Coffee Gelato
version: 0.1.0
description: Instant coffee gelato with whey protein, coconut milk and melted butter, lightly sweetened with honey. Designed for a home Creami or similar on the gelato cycle.
derived_from: null
vertical: food
slots: {}
formats:
  ice_cream:
    inputs:
      - ref: ingredient/whey-concentrate
        qty: 80
        unit: g
      - ref: ingredient/instant-coffee
        qty: 10
        unit: g
        note: Bru powder, weighed dry
      - ref: ingredient/butter
        qty: 14
        unit: g
        note: 1 tbsp, melted
      - ref: ingredient/water
        qty: 59
        unit: g
        temp_c: 100
        note: 2 fl oz, boiling
      - ref: ingredient/coconut-milk
        qty: 299
        unit: g
        note: 10 fl oz
      - ref: ingredient/honey
        qty: 12
        unit: g
    steps:
      - op: 10
        action: Melt the butter first and let it cool.
        equipment: [scale, saucepan]
      - op: 20
        action: Pour the boiling water over the instant coffee, stir to dissolve and let it cool.
        equipment: [kettle, scale]
      - op: 30
        action: Combine the whey, coffee, butter, coconut milk and honey in a bowl. Refrigerate overnight.
        equipment: [bowl, whisk]
        temp_c: 4
      - op: 40
        action: Process in a Creami or similar on the gelato cycle. Single spin.
        equipment: [ice cream maker]
---

Batch makes about one Creami pint. Instant coffee is Bru powder weighed dry, not as the prepared drink. Honey is the only added sweetener. The owner's method says to refrigerate the base overnight before the gelato cycle and does not mention freezing; confirm whether the pint is frozen before spinning. Butter and whey make this non-plant-based; coconut adds a tree-nut allergen declaration.
