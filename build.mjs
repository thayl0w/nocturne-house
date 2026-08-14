import { cp, mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const out = resolve(root, 'dist');
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of ['index.html', 'shop.html', 'soundprint.html', 'audition.html']) {
  await cp(resolve(root, file), resolve(out, file));
}
await cp(resolve(root, 'src'), resolve(out, 'src'), { recursive: true });
await cp(resolve(root, 'assets'), resolve(out, 'assets'), { recursive: true });
console.log('NOCTURNE HOUSE build complete → dist/');
