import { writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake — revision 3 (994 characters).
//
// Revision 3 drops the r2 weigh-everything / Bananas Foster / peanut
// swirl recipe, which improved on v1 but shares v1's creamed-butter
// pound method. R3 takes a genuinely different method and flavour:
// olive oil instead of butter (whisk-and-pour, no creaming, no mixer),
// with instant espresso and dark chocolate chips. Freshness checked
// against all 3,378 field titles: "olive oil" and "coffee" score 0
// hits; the upside-down caramelised-banana angle was rejected before
// use because it already exists in the field, twice, and so was the
// skillet version with brown butter and burnt honey. Gate 1-1000 chars.
const RECIPE = `Olive oil, flour, sugar, very ripe bananas: 1 lb (454 g) each; 4 eggs. Also: 2 tbsp instant espresso dissolved in 2 tbsp hot water, 1 tsp baking soda, 1 tsp salt, 1 tsp vanilla, 100 g dark chocolate chips. Heat oven to 170C/340F; oil and line a 23x13 cm loaf tin. Whisk bananas, olive oil, sugar, eggs, espresso and vanilla in one bowl — no creaming, no mixer. Fold in flour, baking soda and salt just until combined, then the chocolate chips. Pour in, level top. Bake 55-60 min until a skewer comes out with moist crumbs clinging. Rest 10 min in the tin, then turn out. Slice: dark crumb, glossy top, banana in the air.
VARIATIONS: 1) Swap the chips for chopped walnuts. 2) Add a shot of bourbon to the espresso.
TIPS: 1) Moist crumb: black-spotted bananas; yellow ones make a dry cake. 2) Olive oil keeps it moist for days — it is better on day two. 3) Do not overmix once the flour is in, or the crumb turns tough. The coffee never tastes of coffee; it makes the banana taste more like banana.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";

// The gate only judges UTF-8 text of 1 to 1000 characters, so fail loudly
// here rather than write an entry the scorer would refuse.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !RECIPE.trim()) {
  throw new Error(`recipe is ${RECIPE.length} characters; gate needs 1-1000`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} characters)`);
