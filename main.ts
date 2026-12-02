// One Pack, One Seriously Upgraded Bowl
// make.fun competition: u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
//
// This program writes a single complete upgraded instant-noodle recipe to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
// The recipe is one pack of instant noodles, upgraded with a miso-butter
// broth boost, pork (or tofu), vegetables, a jammy egg and crunchy toppings,
// timed step by step, with two variations and three tips. It is written in
// plain English so a beginner can cook it from the page, and kept under
// 1000 characters so it passes the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, line by line, exactly as it will be judged.
// Every amount is exact: grams, millilitres, spoons, minutes and heat levels.
// Nothing here is vague, and nothing is assumed about the cook's skill.
const RECIPE_LINES: string[] = [
  "MISO-BUTTER RAMEN - ONE PACK, UPGRADED, 15 MIN",
  "Base: 1 pack instant ramen + its sachet.",
  "Broth: 500 ml water, 1 tbsp miso, 10 g butter, 1 tsp sesame oil, 1 tsp soy, 1/2 tsp vinegar, 1/4 tsp chilli flakes.",
  "Protein: 80 g pork belly (or 100 g firm tofu).",
  "Veg: 60 g mushrooms, 40 g spinach, 2 spring onions.",
  "Egg: 1 large egg. Toppings: 1 tsp sesame seeds, 1 tsp chilli oil.",
  "1. Boil water on high, 3 min. Stir in miso, butter, oil, soy, vinegar, chilli; simmer 1 min, medium.",
  "2. Add pork (or tofu) and mushrooms; 2 min on medium-high.",
  "3. Add noodles, cook 2 min 30 sec. Crack in egg, cover, 2 min on low for a jammy yolk.",
  "4. Stir in spinach 30 sec. Serve at once; top with onions, sesame, chilli oil.",
  "Variations: (1) Tom yum: swap miso for lime juice + fish sauce. (2) Veggie: swap pork for tofu + sweetcorn.",
  "Tips: 1) Cook noodles in the broth, not plain water. 2) Keep the boil gentle - a hard boil turns noodles mushy. 3) Serve at once; noodles soak up broth and go soggy in 5 min.",
];

const recipe: string = RECIPE_LINES.join("\n") + "\n";

function main(): void {
  // The grader runs this program in a sandbox and reads /output/entry.txt.
  // Locally, set MAKEFUN_OUTPUT_DIR=out to write to ./out instead.
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath: string = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, recipe, "utf8");

  // Self-check: the gate wants UTF-8 text of 1 to 1000 characters, not
  // only white space. [...recipe] counts Unicode code points, which is
  // what a character count means for plain ASCII text like this.
  const chars: number = [...recipe].length;
  const nonBlank: boolean = recipe.trim().length > 0;
  console.log(`wrote ${outPath} (${chars} characters, non-blank: ${nonBlank})`);
  if (chars < 1 || chars > 1000 || !nonBlank) {
    throw new Error(`gate check failed: ${chars} characters, non-blank: ${nonBlank}`);
  }
}

main();
