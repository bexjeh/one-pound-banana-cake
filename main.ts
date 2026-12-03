import { writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake — a complete classic banana cake
// recipe built on one pound each of flour, butter, sugar, eggs and very
// ripe bananas, written to /output/entry.txt for the make.fun judge.
const RECIPE = `Flour, butter, sugar, eggs, very ripe bananas: 1 lb (454 g) each; 9 eggs. Also: 2 tsp baking powder, 1 tsp vanilla, pinch of salt. Weigh it all on a scale, no cups. Heat oven to 175C/350F; butter and line a 23x13 cm loaf tin. Cream butter and sugar until pale, 4 min. Beat in eggs one by one, then vanilla. Fork-mash bananas; fold in flour, baking powder and salt, just until combined. Pour in, level top. Bake 60-70 min until the top splits, turns toffee-dark, and a skewer comes out with moist crumbs clinging. Cool 15 min in tin. Slice warm: custardy middle, toffee edges, banana in the air.
VARIATIONS: 1) Bananas Foster: rum and brown-sugar bananas spooned over each slice. 2) Peanut swirl: 120 g peanut butter swirled through the batter, salted peanuts on top.
TIPS: 1) Moist crumb: black, collapsing bananas; pull while crumbs cling. 2) Even rise: room-temperature butter and eggs; tap the tin once to pop big bubbles. 3) Banana flavour: fork-mash, never blend; weigh the peeled bananas.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";

// The gate only judges UTF-8 text of 1 to 1000 characters, so fail loudly
// here rather than write an entry the scorer would refuse.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !RECIPE.trim()) {
  throw new Error(`recipe is ${RECIPE.length} characters; gate needs 1-1000`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} characters)`);
