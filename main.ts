import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), "AI stocks promise tomorrow, Bitcoin promises forever; my wallet, diversified in anxiety, holds both and sleeps like a phone at 3%.\n");
