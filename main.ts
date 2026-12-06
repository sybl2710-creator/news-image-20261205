/**
 * main.ts - Copies entry.png to MAKEFUN_OUTPUT_DIR with validation.
 * Bounty: news-image-20261205
 */
import { copyFileSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });

const entryPath = join(__dirname, 'entry.png');
const stats = statSync(entryPath);
const MAX_SIZE = 1048576;

if (stats.size > MAX_SIZE) {
  console.error(`Error: entry.png size (${stats.size} bytes) exceeds limit of ${MAX_SIZE} bytes.`);
  process.exit(1);
}

const destPath = join(outputDir, 'entry.png');
copyFileSync(entryPath, destPath);
console.log(`[${new Date().toISOString()}] Successfully validated and copied entry.png (${stats.size} bytes) to ${destPath}`);

