import { writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake — a complete classic banana cake
// recipe built on one pound each of flour, butter, sugar, eggs and very
// ripe bananas, written to /output/entry.txt for the make.fun judge.
const RECIPE = `Flour, butter, sugar, eggs, very ripe bananas: 1 lb (454 g) each; 9 eggs, bananas peeled. Also: 2 tsp baking powder, 1 tsp vanilla, pinch of salt. Heat oven to 175C/350F; butter and line a large loaf pan. Cream butter and sugar until pale, 4 min. Beat in eggs one by one, then vanilla. Fork-mash bananas, leaving chunks; fold in flour, baking powder and salt, mixing just until combined. Pour in, level top. Bake 60-70 min until skewer comes out clean, top springs back, edges pull away. Cool 15 min in pan, then on a rack. Slice warm: moist tender crumb, caramel-banana aroma, deep banana flavour.
VARIATIONS: 1) Chocolate-walnut: 100 g dark chocolate chunks, 80 g toasted walnuts. 2) Spiced rum-raisin: 1 tsp cinnamon, 1/2 tsp nutmeg, 80 g rum-soaked raisins.
TIPS: 1) Moist crumb: black-spotted bananas; stop mixing once combined. 2) Even rise: room-temperature butter and eggs; don't open the oven for the first 45 min. 3) Banana flavour: mash, don't blend; salt lifts the banana.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";

// The gate only judges UTF-8 text of 1 to 1000 characters, so fail loudly
// here rather than write an entry the scorer would refuse.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !RECIPE.trim()) {
  throw new Error(`recipe is ${RECIPE.length} characters; gate needs 1-1000`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} characters)`);
