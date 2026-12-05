// After `npm run build`, writes dist/sw.js: the service worker with the list of files to keep offline.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Plugin } from 'vite';

// Left out of the offline download: older font formats (phones use .woff2), and audio
// (saved the first time each file plays, so the download stays small as audio grows).
const SKIP = /(\.woff$|\.(mp3|m4a|ogg|opus|wav)$|^sw\.js$|\.map$)/i;

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

export function serviceWorker(): Plugin {
  let outDir = 'dist';
  let root = process.cwd();
  return {
    name: 'cards-service-worker',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = join(config.root, config.build.outDir);
    },
    closeBundle() {
      const hash = createHash('sha256');
      const files: string[] = [];
      for (const path of walk(outDir).sort()) {
        const rel = relative(outDir, path).split(sep).join('/');
        if (SKIP.test(rel)) continue;
        files.push(`./${rel}`);
        hash.update(rel).update(readFileSync(path));
      }
      const template = readFileSync(join(root, 'scripts/sw-template.js'), 'utf8');
      const version = hash.digest('hex').slice(0, 12);
      const sw = template.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(files, null, 2));
      writeFileSync(join(outDir, 'sw.js'), sw);
      console.log(`  service worker: ${files.length} files for offline use (version ${version})`);
    },
  };
}
