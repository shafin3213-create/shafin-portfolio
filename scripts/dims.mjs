import fs from 'fs';
import path from 'path';

function dims(p) {
  const buf = fs.readFileSync(p);
  const len = buf.length;
  // PNG: signature 89 50 4E 47, IHDR at offset 8, width at 16, height at 20
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) {
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    return { w, h, type: 'PNG' };
  }
  // JPEG: FF D8 ... scan markers for SOF0-15 (except C4,C8,CC)
  if (buf[0] === 0xFF && buf[1] === 0xD8) {
    let off = 2;
    while (off < len - 9) {
      if (buf[off] !== 0xFF) { off++; continue; }
      const marker = buf[off + 1];
      if (marker >= 0xC0 && marker <= 0xCF && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
        const h = buf.readUInt16BE(off + 5);
        const w = buf.readUInt16BE(off + 7);
        return { w, h, type: 'JPEG' };
      }
      const segLen = buf.readUInt16BE(off + 2);
      off += 2 + segLen;
    }
    return { w: 0, h: 0, type: 'JPEG' };
  }
  // WEBP: 'RIFF'....'WEBP', VP8 / VP8L / VP8X
  if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
      buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50) {
    const fmt = buf.toString('ascii', 12, 15);
    if (fmt === 'VP8L') {
      const b = buf.readUInt32LE(21);
      const w = (b & 0x3FFF) + 1;
      const h = ((b >> 14) & 0x3FFF) + 1;
      return { w, h, type: 'WEBP(L)' };
    } else if (fmt === 'VP8 ') {
      const w = buf.readUInt16LE(26) & 0x3FFF;
      const h = buf.readUInt16LE(28) & 0x3FFF;
      return { w, h, type: 'WEBP' };
    } else if (fmt === 'VP8X') {
      const w = ((buf[24] | (buf[25] << 8)) & 0xFFFF) + 1;
      const h = ((buf[26] | (buf[27] << 8)) & 0xFFFF) + 1;
      return { w, h, type: 'WEBP(X)' };
    }
    return { w: 0, h: 0, type: 'WEBP?' };
  }
  return null;
}

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { out.push(...walk(full)); continue; }
    if (/\.(png|jpe?g|webp)$/i.test(e.name)) out.push(full);
  }
  return out;
}

const dirs = process.argv.slice(2);
for (const dir of dirs) {
  if (!fs.existsSync(dir)) { console.log(`SKIP (not found): ${dir}`); continue; }
  console.log(`\n=== ${dir} ===`);
  const files = walk(dir).sort();
  for (const f of files) {
    try {
      const d = dims(f);
      const kb = (fs.statSync(f).size / 1024).toFixed(1);
      const rel = path.relative(dir, f) || path.basename(f);
      if (d) console.log(`${rel} | ${kb}KB | ${d.w}x${d.h} | ${d.type}`);
      else console.log(`${rel} | ${kb}KB | ?x? | unknown`);
    } catch (err) {
      console.log(`${path.relative(dir, f)} | ERR ${err.message}`);
    }
  }
}
