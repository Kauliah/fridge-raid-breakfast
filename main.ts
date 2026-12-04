// Fridge Raid Breakfast — main.ts
// Writes the recipe to /output/entry.txt (1-1000 chars, UTF-8).
// One program, no inputs, no network: the recipe text below is the entry.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE FRIDGE-RAID FRITTER
The $5 breakfast that eats the leftovers first.

Serves 1 · 10 minutes · ~27 g protein · about $1.50

You need:
• 2 eggs
• 40 g rolled oats
• 4 tbsp Greek yogurt
• 1 slice bread, torn to crumbs
• 1 small handful frozen mixed veg (peas, carrots, sweetcorn)
• 1 tsp oil · salt · pepper · chilli flakes

1. Tip the veg into a mug, cover with boiling water, wait 2 minutes, drain.
2. Beat in the eggs, oats, 3 tbsp yogurt, breadcrumbs, salt and pepper. Rest 1 minute so the oats drink up the egg.
3. Heat the oil in a small pan on medium — not high, so the oats toast instead of burning. Pour in the mix, spread flat, cook 3 minutes until the base is golden and the top just sets.
4. Slide a plate over the pan, flip the fritter onto it, slide it back in and cook 2 minutes more.
5. Eat straight from the pan, crisp outside and soft inside, with the last spoonful of yogurt and chilli flakes on top.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} chars)`);
