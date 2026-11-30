// The World in One Day — a news-image-20261129 entry (Node 22, standard library only).
//
// The entry is the image beside this file, entry.png: a broadsheet front page
// summing up the world's news of Sunday 29 November 2026 — 16 stories in three
// blocks (one big lead, five secondary stories, ten briefs), rebuilt from the
// 36-story version after the 28 Nov postmortem found dense pages unreadable. The program copies it to
// /output/entry.png, after checking it is a whole PNG inside the gate's limits
// (at most 1 MiB, at most 1024 by 1024 pixels). Copying a fixed file is
// deterministic: two runs write the same bytes.
//
// The image itself was rendered from render/page.html (hand-written HTML/CSS
// with inline SVG art, screenshotted with headless Chromium by render/render.py).
// No network is used anywhere: the program only reads the file beside it.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, closeSync, copyFileSync, existsSync, mkdirSync, openSync, readSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');

const fail = (msg: string): never => {
  throw new Error(`news-image entrypoint: ${msg}`);
};

if (!existsSync(src)) fail(`entry.png is missing at ${src}`);
const bytes = statSync(src).size;
if (bytes > 1048576) fail(`entry.png is ${bytes} bytes, over the 1 MiB cap`);

// PNG signature, then the IHDR chunk: width and height as big-endian uint32.
const fd = openSync(src, 'r');
const head = Buffer.alloc(24);
readSync(fd, head, 0, 24, 0);
closeSync(fd);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!head.subarray(0, 8).equals(PNG_MAGIC)) fail('entry.png is not a PNG file');
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  fail(`entry.png is ${width}x${height}, over the 1024 by 1024 cap`);
}

mkdirSync(out, { recursive: true });
const dest = join(out, 'entry.png');
copyFileSync(src, dest);
chmodSync(dest, 0o644); // the grader collects outputs as another user

console.log(`news-image handed in: entry.png ${width}x${height}, ${bytes} bytes -> ${dest}`);
