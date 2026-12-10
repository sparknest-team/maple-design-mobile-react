const { readFileSync, writeFileSync } = await import('node:fs');
const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const entries = JSON.parse(read('../resolver/registry.json')).map(([name, [path, symbol]]) => ({ name, path, symbol }));
writeFileSync(new URL('./catalog.json', import.meta.url), JSON.stringify(entries, null, 2) + '\n');
