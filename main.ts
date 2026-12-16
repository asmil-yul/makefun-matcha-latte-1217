// Iced matcha latte in grams: balanced 1:10 matcha-to-water whisk,
// milk layered under a slow pour so the green floats, one sharp tip.
// Gate: UTF-8 text of 1-500 characters written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Iced Matcha Latte (1 glass)",
  "4 g ceremonial matcha, 40 g water at 75°C, 8 g honey, 140 g cold milk, 80 g ice.",
  "Sift matcha into a bowl, add water, whisk in a fast W motion 20 seconds until frothy with no lumps; stir in honey.",
  "Fill a glass with ice, pour in milk, then pour matcha slowly over the back of a spoon so it layers on top. Stir before drinking.",
  "Tip: never use boiling water — 75°C keeps matcha sweet and bright instead of bitter; 1:10 matcha-to-water is the ratio to remember.",
].join("\n");

if (recipe.length > 500) throw new Error(`recipe is ${recipe.length} chars, gate is 500`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
