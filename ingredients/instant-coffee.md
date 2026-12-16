---
id: instant-coffee
code: ING-1392
name: Coffee, instant, regular, powder
version: 0.1.0
description: Dry instant coffee powder, dissolved in boiling water for the bulletproof coffee gelato base. Weighed dry, not as the prepared drink.
category: coffee
supplier:
  name: TBD
  product: Bru instant coffee
  notes: Bru (India/SG) is a coffee-chicory blend, so this pure-coffee panel likely overstates caffeine and potassium for the actual product. Replace with the Bru pack label when locked.
basis: per_100g
default_source: usda_fdc
sources:
  usda_fdc:
    type: usda_fdc
    ref: "FDC 171893 · Beverages, coffee, instant, regular, powder (SR Legacy). Proxy until the café locks the Bru pack label."
nutrition:
  energy_kcal: 353
  protein_g: 12.2
  fat_g: 0.5
  saturated_fat_g: 0.197
  carbohydrate_g: 75.4
  sugars_g: 0
  fibre_g: 0
  sodium_mg: 37
  calcium_mg: 141
  iron_mg: 4.41
  magnesium_mg: 327
  potassium_mg: 3535
  zinc_mg: 0.35
  vitamin_a_ug: 0
  vitamin_c_mg: 0
  vitamin_d_ug: 0
  vitamin_k_ug: 1.9
  vitamin_b12_ug: 0
  folate_ug: 0
  caffeine_mg: 3142
allergens: []
diet:
  plant_based: true
  vegetarian: true
---

Instant coffee is a **dry soluble extract**, not an extraction like `espresso`. Caffeine and potassium are very high per 100 g; a gelato batch uses about 10 g. Bru is sold as a coffee-chicory blend, so when the café locks the product, replace this panel with the Bru `manufacturer_label` values and bump the version.
