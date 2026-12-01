import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const ENTRY = `One Pack, One Seriously Upgraded Bowl: Miso Butter Chicken Ramen

BROTH BOOST — Stir into the seasoning sachet: 1 tbsp (15 g) white miso, 10 g butter, 1 tsp (5 ml) soy sauce, 1/2 tsp (2 g) sugar, 1/4 tsp (1 g) chilli flakes. The miso adds deep savoury body; the butter gives the broth a silky, restaurant richness.

PROTEIN, VEG & EGG — 120 g chicken thigh, sliced thin; 60 g mushrooms, sliced; 50 g baby spinach; 1 large egg.

TOPPINGS — 1 spring onion (15 g), sliced; 1 tsp (3 g) toasted sesame seeds; 1 tsp (5 ml) chilli oil.

METHOD — 1) Boil 500 ml water in a small pot over high heat. Lower the egg in and boil 6 minutes 30 seconds for a jammy yolk, then lift it into cold water. 2) Keep the water at a rolling boil, add the noodles and cook 2 minutes, stirring once. 3) Turn the heat to medium, stir in the seasoning sachet plus the miso, butter, soy, sugar and chilli flakes. Add the chicken and mushrooms; simmer 3 minutes until the chicken is cooked through. 4) Add the spinach and cook 30 seconds until just wilted. 5) Turn off the heat, rest 1 minute, pour into a bowl. Peel and halve the egg, lay it on top, scatter the spring onion, sesame seeds and chilli oil.

VARIATIONS — 1) Spicy peanut: swap the miso for 1 tbsp (16 g) peanut butter and the butter for 1 tsp chilli oil. 2) Veggie: swap the chicken for 100 g firm tofu, cubed, and add 30 g sweetcorn with the spinach.

TIPS — 1) Cook the noodles a touch under — they keep softening in the hot broth, so 2 minutes is enough. 2) Never boil the miso hard; medium heat keeps its flavour sweet, not bitter. 3) Serve the moment the egg goes on: a bowl left standing turns soggy in minutes.`;

const REQUIRED_SECTIONS = ["BROTH BOOST", "PROTEIN, VEG & EGG", "TOPPINGS", "METHOD", "VARIATIONS", "TIPS"];
for (const section of REQUIRED_SECTIONS) {
  if (!ENTRY.includes(section)) {
    fail("entry text is missing required section: " + section);
  }
}
if (ENTRY.length < 1200 || ENTRY.length > 1800) {
  fail("entry text length out of range: " + ENTRY.length);
}

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = OUTPUT_DIR + "/entry.txt";

function fail(message) {
  throw new Error(message);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
chmodSync(OUTPUT_PATH, 0o644);

const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  fail("entry.txt content differs from the entry text");
}
const mode = statSync(OUTPUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  fail("entry.txt mode is not 0644");
}
console.log("entry.txt written and verified: " + Buffer.byteLength(ENTRY, "utf8") + " bytes, " + ENTRY.length + " characters");
