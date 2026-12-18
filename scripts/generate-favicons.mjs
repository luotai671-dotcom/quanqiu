import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const OUT_DIR = path.resolve('public/favicon');
fs.mkdirSync(OUT_DIR, { recursive: true });

// CRC32 helper for PNG chunks
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * stride] = 0; // filter none
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function blendPixel(buf, idx, r, g, b, a) {
  const alpha = Math.max(0, Math.min(1, a));
  if (alpha <= 0) return;
  const inv = 1 - alpha;
  buf[idx] = Math.round(r * alpha + buf[idx] * inv);
  buf[idx + 1] = Math.round(g * alpha + buf[idx + 1] * inv);
  buf[idx + 2] = Math.round(b * alpha + buf[idx + 2] * inv);
  buf[idx + 3] = Math.min(255, Math.round(255 * (alpha + (buf[idx + 3] / 255) * inv)));
}

function renderIcon(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const scale = size / 64;

  // Octagon distance helper in normalized 64x64 space
  const inOctagon = (nx, ny) => {
    const ax = Math.abs(nx - 32);
    const ay = Math.abs(ny - 32);
    return Math.max(ax, ay, (ax + ay) / Math.SQRT2 * 0.94) <= 29;
  };

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const idx = (y * size + x) * 4;
      const nx = (x + 0.5) / scale;
      const ny = (y + 0.5) / scale;
      const ax = Math.abs(nx - 32);
      const ay = Math.abs(ny - 32);
      const octDist = Math.max(ax, ay, (ax + ay) * 0.665) - 29;

      if (octDist <= 0.8) {
        const edgeAlpha = octDist > -0.8 ? Math.max(0, Math.min(1, (0.8 - octDist) / 1.6)) : 1;
        // Deep-Sea Dark Petrol (#0D3538) to Graphite (#14171A) diagonal gradient
        const t = Math.max(0, Math.min(1, (nx + ny) / 128));
        const bgR = Math.round(13 * (1 - t) + 20 * t);
        const bgG = Math.round(53 * (1 - t) + 23 * t);
        const bgB = Math.round(56 * (1 - t) + 26 * t);
        blendPixel(rgba, idx, bgR, bgG, bgB, edgeAlpha);

        // Champagne Gold border (#C8AE7D)
        if (octDist > -3.1 && octDist <= 0.4) {
          const borderAlpha = Math.max(0, Math.min(1, 1 - Math.abs(octDist + 1.35) / 1.75));
          blendPixel(rgba, idx, 200, 174, 125, borderAlpha * edgeAlpha);
        }

        // Meridian circle (#EEF2F5)
        const r = Math.hypot(nx - 32, ny - 32);
        const ringDist = Math.abs(r - 16);
        if (ringDist < 1.5) {
          blendPixel(rgba, idx, 238, 242, 245, (1 - ringDist / 1.5) * 0.85);
        }

        // Meridian ellipse (#C8AE7D)
        const ex = (nx - 32) / 8;
        const ey = (ny - 32) / 16;
        const elDist = Math.abs(Math.hypot(ex, ey) - 1) * 10;
        if (elDist < 1.3) {
          blendPixel(rgba, idx, 200, 174, 125, (1 - elDist / 1.3) * 0.88);
        }

        // Amber Orange telemetry arc (#D97724)
        const arc1 = distToSegment(nx, ny, 17, 41, 31, 24);
        const arc2 = distToSegment(nx, ny, 31, 24, 47, 24);
        const arcDist = Math.min(arc1, arc2);
        if (arcDist < 2.2) {
          blendPixel(rgba, idx, 217, 119, 36, Math.min(1, (2.2 - arcDist) / 1.3));
        }

        // Focal beacon node (#D97724 core + #EEF2F5 halo)
        const nodeDist = Math.hypot(nx - 47, ny - 24);
        if (nodeDist < 5.2 && inOctagon(nx, ny)) {
          if (nodeDist > 3.5) {
            blendPixel(rgba, idx, 238, 242, 245, (5.2 - nodeDist) / 1.7);
          } else {
            blendPixel(rgba, idx, 217, 119, 36, 1);
          }
        }
      }
    }
  }
  return encodePng(size, size, rgba);
}

function createIco(png16, png32) {
  // ICO header (6 bytes) + 2 directory entries (16 bytes each)
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO type
  header.writeUInt16LE(2, 4); // 2 images

  const entries = Buffer.alloc(32);
  let offset = 6 + 32;

  const images = [
    { size: 16, buf: png16 },
    { size: 32, buf: png32 }
  ];

  images.forEach((img, idx) => {
    const base = idx * 16;
    entries[base] = img.size;
    entries[base + 1] = img.size;
    entries[base + 2] = 0;
    entries[base + 3] = 0;
    entries.writeUInt16LE(1, base + 4);
    entries.writeUInt16LE(32, base + 6);
    entries.writeUInt32LE(img.buf.length, base + 8);
    entries.writeUInt32LE(offset, base + 12);
    offset += img.buf.length;
  });

  return Buffer.concat([header, entries, png16, png32]);
}

const targets = [
  { name: 'favicon-16x16.png', size: 16 },
  { name: 'favicon-32x32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'android-chrome-192x192.png', size: 192 },
  { name: 'android-chrome-512x512.png', size: 512 }
];

const generated = {};
for (const target of targets) {
  const png = renderIcon(target.size);
  generated[target.size] = png;
  fs.writeFileSync(path.join(OUT_DIR, target.name), png);
}

const ico = createIco(generated[16], generated[32]);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), ico);
console.log('Generated favicons:', targets.map((t) => t.name).concat('favicon.ico').join(', '));
