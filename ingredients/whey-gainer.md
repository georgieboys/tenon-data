---
id: whey-gainer
code: ING-1393
name: Myprotein Impact Weight Gainer
version: 0.1.0
description: Myprotein Impact Weight Gainer (sold as Impact Whey Gainer), an oat-flour and milk-protein gainer powder. Used in the burnt yogurt cake.
category: protein_powder
supplier:
  name: TBD
  product: Myprotein Impact Weight Gainer / Impact Whey Gainer (2.5 kg)
basis: per_100g
default_source: manufacturer_label
sources:
  manufacturer_label:
    type: manufacturer_label
    ref: "Myprotein Impact Weight Gainer, nutrition per 100 g (myprotein.com product page 10529988, flavour not stated on the panel). Ingredients: oat flour (65%), protein blend (28%) (whey protein concentrate (milk) with emulsifiers soy and sunflower lecithin, milk protein concentrate), maltodextrin (5%), flavouring, colour (beetroot red), sweetener (sucralose). Salt 0.40 g converted to sodium at salt ÷ 2.5."
    captured: "2026-12-17"
    url: "https://www.myprotein.com/p/sports-nutrition/impact-weight-gainer/10529988/"
nutrition:
  energy_kcal: 372
  protein_g: 31
  fat_g: 5.6
  saturated_fat_g: 1.3
  carbohydrate_g: 46
  sugars_g: 2.9
  fibre_g: 6.3
  sodium_mg: 160
  calcium_mg: null
  iron_mg: null
  magnesium_mg: null
  potassium_mg: null
  zinc_mg: null
  vitamin_a_ug: null
  vitamin_c_mg: null
  vitamin_d_ug: null
  vitamin_k_ug: null
  vitamin_b12_ug: null
  folate_ug: null
  caffeine_mg: null
allergens: [milk, soy, gluten]
diet:
  plant_based: false
  vegetarian: true
---

Panel from the published Myprotein label (1570 kJ ≈ 372 kcal per 100 g); the same figures appear in third-party listings for the unflavoured variant. Values vary by flavour (Chocolate Smooth lists 28 g protein, 52 g carbohydrate, 0.09 g salt), so replace this panel with the café tub's label when the SKU is confirmed. Oat flour is the main ingredient, so this is a carbohydrate-led gainer, not a whey concentrate. Micros and caffeine are not on the label and stay `null`. The label also warns it may contain wheat and barley.
