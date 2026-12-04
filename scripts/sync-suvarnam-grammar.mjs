import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const grammarUrl =
  'https://raw.githubusercontent.com/Hamshik/Suvarnam-Shodhana/main/syntaxes/suvarnam.tmLanguage.json';
const outputUrl = new URL(
  '../.source/suvarnam-extension/syntaxes/suvarnam.tmLanguage.json',
  import.meta.url,
);

const response = await fetch(grammarUrl);
if (!response.ok) {
  throw new Error(
    `Could not fetch Suvarnam grammar (${response.status} ${response.statusText})`,
  );
}

const grammarText = await response.text();
const grammar = JSON.parse(grammarText);
if (
  typeof grammar !== 'object' ||
  grammar === null ||
  grammar.scopeName !== 'source.suvarnam' ||
  !Array.isArray(grammar.patterns) ||
  typeof grammar.repository !== 'object'
) {
  throw new Error('Fetched file is not a valid Suvarnam TextMate grammar');
}

await mkdir(dirname(fileURLToPath(outputUrl)), { recursive: true });
await writeFile(outputUrl, `${JSON.stringify(grammar, null, 2)}\n`);
console.log(`Synced Suvarnam grammar from ${grammarUrl}`);
