import * as THREE from 'three';
import { box, cyl } from './helpers.js';
import { M } from './materials.js';

/* ---------- shared wardrobe body builder ---------- */
export function wardrobe(w, h, d, bodyMat, doorMat, doors=2, knobStyle='bar') {
  const g = new THREE.Group();
  box(w, h, d, bodyMat, 0, h/2, 0, g);
  box(w+0.04, 0.06, d+0.04, bodyMat, 0, h+0.03, 0, g);
  box(w-0.06, 0.07, d-0.04, bodyMat, 0, 0.035, 0, g);
  const dw = (w-0.12)/doors;
  for (let i=0;i<doors;i++) {
    const cx = -w/2 + 0.06 + dw*(i+0.5);
    box(dw-0.015, h-0.24, 0.025, doorMat, cx, h/2+0.02, d/2+0.012, g);
  }
  function handle(x) {
    if (knobStyle === 'gold') {
      const k = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 12), M.gold);
      k.position.set(x, h/2+0.05, d/2+0.045); k.castShadow = true; g.add(k);
    } else {
      cyl(0.011, 0.011, 0.2, M.metal, x, h/2+0.05, d/2+0.045, g, 10);
    }
  }
  if (doors === 2) { handle(-0.07); handle(0.07); }
  else { handle(-w/4-0.05); handle(-w/4+0.05); handle(w/4-0.05); handle(w/4+0.05); }
  return g;
}
