// sell-sunscreen-vampire — make.fun "Sell Sunscreen to a Vampire"
// (u-azazex-sell-sunscreen-to-a-vampire-77171bae)
// Gate: /output/entry.txt is UTF-8, 1-199 characters, not whitespace-only.
// Judge order: on-subject first, then funnier, more convincing, more
// original (no coffin, mirror or garlic retreads), then tighter craft.
// Revision (final): the brave line wins the internal duel. The safe
// sunrise draft was heartfelt but not funny, and "watch a sunrise" is
// the first angle the field reaches for. The brave decision nobody
// else takes: sunscreen is not sold as protection at all, it is sold
// as a weapon — it fires the bodyguard (the sun) that lets vampire
// hunters sleep by day, so the vampire can knock on their door at
// noon. That is funnier (the bodyguard twist), more convincing (a
// concrete new power, not a vague beach day) and more original (no
// coffin, mirror or garlic anywhere near it).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Vampire, your hunters sleep soundly only because the sun stands guard for them; SPF 50 fires their bodyguard — so stroll out at noon and knock on their door.";

const OUTPUT_PATH = "/output/entry.txt";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`ENTRY must be 1-199 characters, got ${ENTRY.length}`);
}
if (/[\n\r]/.test(ENTRY)) throw new Error("ENTRY must be a single line");
if (ENTRY.trim().length === 0) throw new Error("ENTRY must not be blank");
if (ENTRY !== ENTRY.trim()) throw new Error("ENTRY must be trimmed");
if (!/sunscreen|SPF/i.test(ENTRY)) throw new Error("ENTRY must name the sunscreen");
if (!/vampire/i.test(ENTRY)) throw new Error("ENTRY must name the vampire");

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
if (roundTrip !== ENTRY) throw new Error("Round-trip verification failed");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
