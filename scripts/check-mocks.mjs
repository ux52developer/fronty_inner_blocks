import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const blocksDir = 'blocks';

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const offenders = walk(blocksDir)
  .filter((file) => /\.(ts|tsx)$/.test(file))
  .filter((file) => readFileSync(file, 'utf8').includes('@frontify/app-bridge/testing'));

if (offenders.length > 0) {
  console.error('Los bloques no deben importar código de pruebas (@frontify/app-bridge/testing):');
  offenders.forEach((file) => console.error(` - ${file}`));
  process.exit(1);
}

console.log('OK: ningún bloque importa código de pruebas.');
