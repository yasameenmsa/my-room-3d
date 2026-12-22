import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { M, mat } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- book niche above the bed (photo 21-34-48) — lives on the south wall ---------- */
export function buildBookNiche(southDecor) {
  const g = new THREE.Group();
  g.position.x = 0.2; // shifted slightly east, away from the straw hat
  southDecor.add(g);
  const zWall = RD/2 - 0.06;
  box(1.55, 0.52, 0.03, mat(0xe9c3d3,0.95), -0.5, 1.8, zWall, g, false); // niche back
  const fm = mat(0xf3d9e2, 0.85);
  box(1.65, 0.06, 0.09, fm, -0.5, 2.08, zWall-0.03, g, false);
  box(1.65, 0.05, 0.09, fm, -0.5, 1.53, zWall-0.03, g, false);
  box(0.06, 0.6, 0.09, fm, -1.31, 1.8, zWall-0.03, g, false);
  box(0.06, 0.6, 0.09, fm, 0.31, 1.8, zWall-0.03, g, false);
  box(1.55, 0.035, 0.2, M.white, -0.5, 1.555, zWall-0.08, g); // shelf
  const bookCols = [0x7a4a52,0x4a6a7a,0x8a7a4a,0x5a7a5a,0xa08a6a,0x6a4a7a,0xb09a7a,0x4a5a6a,0x9a5a4a,0x6a7a8a];
  let bx = -1.22, bi = 0;
  while (bx < 0.18) {
    const bw = 0.045 + ((bi*37)%10)*0.003;
    const bh = 0.28 + ((bi*53)%10)*0.012;
    const book = box(bw, bh, 0.14, mat(bookCols[bi%bookCols.length],0.85), bx+bw/2, 1.573+bh/2, zWall-0.08, g);
    if (bi === 17) book.rotation.z = 0.16;
    bx += bw + 0.008; bi++;
  }
  return g;
}
