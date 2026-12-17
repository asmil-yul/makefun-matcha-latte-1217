// Iced matcha latte in grams: 3 g ceremonial matcha whisked 1:15
// with 75°C water, honey dissolved in the warm matcha, then layered
// slowly over 160 g cold milk and ice so the green floats.
// Gate: UTF-8 text of 1-500 characters written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Iced Matcha Latte (1 glass)",
  "3 g ceremonial matcha, 45 g water at 75°C, 10 g honey, 160 g cold milk, 80 g ice.",
  "Sift matcha into a bowl, add water, whisk fast in a W motion 20 seconds until frothy, no lumps; stir in honey to dissolve.",
  "Fill glass with ice, pour in milk, then pour matcha slowly over a spoon's back so it layers. Stir before drinking.",
  "Tip: never boiling water — 75°C keeps matcha sweet and bright; ratios 1:15 matcha:water and 3:160 matcha:milk balance strength, no bitterness.",
].join("\n");

if (recipe.length > 500) throw new Error(`recipe is ${recipe.length} chars, gate is 500`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
