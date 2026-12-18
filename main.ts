// Black Opium-inspired kitchen perfume recipe.
// Deterministic: writes the same entry text on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Black Opium-inspired kitchen perfume (30.0g, about 35ml)
Pear and pink pepper sparkle over jasmine, orange blossom and a coffee-vanilla centre, grounded by patchouli and cedar.
Weigh on a 0.1g scale into a glass jar, a fresh pipette per oil:
26.5g perfumer's alcohol (190-proof ethanol)
0.8g vanilla absolute
0.6g coffee CO2 extract
0.4g jasmine absolute
0.4g orange blossom absolute
0.3g pear accord, 10% in alcohol
0.2g pink pepper essential oil
0.4g patchouli essential oil
0.4g cedarwood essential oil
Mix: add alcohol first, then patchouli, cedar, coffee and vanilla; swirl 1 minute. Add jasmine and orange blossom, then pear and pink pepper last. Cap and shake 1 minute.
Macerate sealed, dark and cool, 2 weeks, shaking daily; rest 1 more week to cure. If cloudy, pour through a coffee filter into a 50ml amber spray bottle.
Safety: flammable - keep from flames, eyes and broken skin; do not ingest. Patch test: 1 spray on inner elbow, wait 24 hours; stop use if redness or itching.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote /output/entry.txt (${entry.length + 1} chars)`);
