/**
 * Builds aligned, border-free before/after crops for the Smile Gallery.
 *
 * The source photos come in different sizes, some with a lavender frame or
 * slideshow overlays baked in, and the before/after shots of each patient are
 * framed at different scales. For every pair we mark two anchors (eye-line
 * midpoint + mouth for faces, incisor midline + incisal edge for close-ups),
 * then cut both photos with the same box expressed relative to those anchors,
 * so the patient sits in exactly the same place in both images and the slider
 * lines up. Run with: node scripts/crop-gallery.mjs
 */
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SRC = path.join(__dirname, '..', 'public', 'images');
const OUT = path.join(SRC, 'gallery');

// anchor = {x, y}; d = scale reference (eye-line → mouth for faces,
// width of the two upper central incisors for close-ups);
// bounds = usable area [x0, y0, x1, y1] (excludes frames / overlays).
const pairs = [
  {
    slug: 'implants', kind: 'face',
    before: { file: 'implants before.jpg.jpeg', anchor: { x: 215, y: 235 }, d: 160, bounds: [12, 12, 367, 497] },
    after: { file: 'implants after.jpg.jpeg', anchor: { x: 210, y: 237 }, d: 178, bounds: [12, 12, 367, 501] },
  },
  {
    slug: 'veneers', kind: 'face',
    before: { file: 'veneers before.jpg.jpeg', anchor: { x: 265, y: 210 }, d: 215, bounds: [0, 0, 515, 540] },
    after: { file: 'veneers after.jpg.jpeg', anchor: { x: 265, y: 207 }, d: 215, bounds: [0, 0, 552, 535] },
  },
  {
    slug: 'full-mouth-rehab', kind: 'face',
    before: { file: 'full mouth rehab 2 before.jpg.jpeg', anchor: { x: 198, y: 205 }, d: 167, bounds: [12, 12, 366, 497] },
    after: { file: 'full mouth rehab 2 after.jpg.jpeg', anchor: { x: 195, y: 231 }, d: 174, bounds: [12, 12, 366, 506] },
  },
  {
    slug: 'discoloured-tooth', kind: 'intraoral',
    before: { file: 'discolored tooth management before.jpg.jpeg', anchor: { x: 295, y: 195 }, d: 235, bounds: [11, 11, 552, 366] },
    after: { file: 'discolored tooth management after.jpg.jpeg', anchor: { x: 287, y: 210 }, d: 195, bounds: [11, 11, 556, 367] },
  },
  {
    slug: 'missing-tooth', kind: 'face',
    before: { file: 'missing tooth management.jpg.jpeg', anchor: { x: 188, y: 290 }, d: 165, bounds: [13, 13, 365, 555] },
    after: { file: 'missing tooth management after.jpg.jpeg', anchor: { x: 187, y: 282 }, d: 163, bounds: [13, 13, 365, 555] },
  },
  {
    slug: 'complete-denture', kind: 'face',
    before: { file: 'complete denture before.jpg.jpeg', anchor: { x: 175, y: 237 }, d: 133, bounds: [0, 0, 349, 474] },
    after: { file: 'complete denture after.jpg.jpeg', anchor: { x: 175, y: 222 }, d: 138, bounds: [0, 0, 344, 474] },
  },
  {
    slug: 'smile-makeover', kind: 'face',
    before: { file: 'smile makeover before.jpg.jpeg', anchor: { x: 205, y: 259 }, d: 114, bounds: [14, 14, 381, 549] },
    after: { file: 'smile makeover after.jpg.jpeg', anchor: { x: 155, y: 214 }, d: 91, bounds: [11, 11, 287, 421] },
  },
];

const KIND = {
  // 4:5 portrait, forehead to chin.
  face: { ar: 4 / 5, oy: 0.6, maxH: 1.15, minH: 0.8, size: [640, 800] },
  // 3:2 landscape, centred on the incisal edge.
  intraoral: { ar: 3 / 2, oy: 0, maxH: 0.9, minH: 0.5, size: [720, 480] },
};

function box(img, ox, oy, hh, ar) {
  const hw = hh * ar;
  const cx = img.anchor.x + ox * img.d;
  const cy = img.anchor.y + oy * img.d;
  return {
    left: cx - hw * img.d, top: cy - hh * img.d,
    width: 2 * hw * img.d, height: 2 * hh * img.d,
  };
}

const fits = (b, [x0, y0, x1, y1]) =>
  b.left >= x0 && b.top >= y0 && b.left + b.width <= x1 && b.top + b.height <= y1;

(async () => {
  for (const p of pairs) {
    const k = KIND[p.kind];
    let best = null;
    for (let hh = k.maxH; hh >= k.minH && !best; hh -= 0.01) {
      let cand = null;
      for (let ox = -0.25; ox <= 0.25; ox += 0.01) {
        for (let dy = -0.3; dy <= 0.3; dy += 0.01) {
          const oy = k.oy + dy;
          if (!fits(box(p.before, ox, oy, hh, k.ar), p.before.bounds)) continue;
          if (!fits(box(p.after, ox, oy, hh, k.ar), p.after.bounds)) continue;
          const cost = Math.abs(ox) + Math.abs(dy);
          if (!cand || cost < cand.cost) cand = { ox, oy, hh, cost };
        }
      }
      best = cand;
    }
    if (!best) throw new Error(`No common crop fits for ${p.slug}`);

    for (const side of ['before', 'after']) {
      const img = p[side];
      const b = box(img, best.ox, best.oy, best.hh, k.ar);
      await sharp(path.join(SRC, img.file))
        .extract({
          left: Math.round(b.left), top: Math.round(b.top),
          width: Math.round(b.width), height: Math.round(b.height),
        })
        .resize(k.size[0], k.size[1], { fit: 'fill', kernel: 'lanczos3' })
        .sharpen({ sigma: 0.6 })
        .jpeg({ quality: 86, mozjpeg: true })
        .toFile(path.join(OUT, `${p.slug}-${side}.jpg`));
    }
    console.log(p.slug, `hh=${best.hh.toFixed(2)} ox=${best.ox.toFixed(2)} oy=${best.oy.toFixed(2)}`);
  }
})();
