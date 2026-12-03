import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SHOT_MAX_BYTES = 262144; // 256 KiB
const SHOT_LONG_SIDE_MAX = 1280;
const SHOT_SHORT_SIDE_MIN = 480;

function imageDimensions(path: string): { width: number; height: number } {
  const buf = readFileSync(path);
  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    return { width: view.getUint32(16), height: view.getUint32(20) };
  }
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset < buf.length - 9) {
      if (buf[offset] !== 0xff) { offset++; continue; }
      const marker = buf[offset + 1];
      if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7)) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        return { width, height };
      }
      offset += 2 + buf.readUInt16BE(offset + 2);
    }
  }
  throw new Error(`${path}: unsupported or corrupt PNG/JPEG image`);
}

function validateScreenshots(dir: string): string[] {
  if (!existsSync(dir)) throw new Error('Missing screenshots/ directory');
  const names = readdirSync(dir)
    .filter((n) => !n.startsWith('.'))
    .sort();

  if (names.length < 3 || names.length > 4) {
    throw new Error(`screenshots/ must contain 3 to 4 images (found ${names.length})`);
  }

  for (const name of names) {
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(name)) {
      throw new Error(`Invalid screenshot filename: ${name}`);
    }
    const full = join(dir, name);
    const bytes = statSync(full).size;
    if (bytes > SHOT_MAX_BYTES) {
      throw new Error(`screenshots/${name} is ${bytes} bytes (max ${SHOT_MAX_BYTES})`);
    }
    const { width, height } = imageDimensions(full);
    const longSide = Math.max(width, height);
    const shortSide = Math.min(width, height);
    if (longSide > SHOT_LONG_SIDE_MAX || shortSide < SHOT_SHORT_SIDE_MIN) {
      throw new Error(
        `screenshots/${name} (${width}x${height}) breaks dimension rules (long <= 1280, short >= 480)`
      );
    }
  }
  return names;
}

validateScreenshots(join(here, 'screenshots'));

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

const shotsOut = join(out, 'screenshots');
mkdirSync(shotsOut, { recursive: true });
cpSync(join(here, 'screenshots'), shotsOut, { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: SHOT_MAX_BYTES },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(out, 'dossier.json'), dossier);
console.log('Successfully packaged AETHERION submission to', out);
