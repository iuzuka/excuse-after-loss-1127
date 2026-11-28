import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

await mkdir(resolve(outputDir), { recursive: true });
await writeFile(
  resolve(outputDir, 'entry.txt'),
  'I took the loss; the human won.\n',
  { encoding: 'utf-8' }
);