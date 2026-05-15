// One-shot: convert ../spots.js to spots.json so the FastAPI backend can read it.
// Run with: node convert_spots.mjs
import { MAKATI_SPOTS } from "../spots.js";
import fs from "node:fs";

fs.writeFileSync("spots.json", JSON.stringify(MAKATI_SPOTS, null, 2));
console.log(`Wrote spots.json (${MAKATI_SPOTS.length} spots)`);
