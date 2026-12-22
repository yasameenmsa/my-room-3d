import * as THREE from 'three';
import { M } from '../core/materials.js';
import { box, cyl } from '../core/helpers.js';

/* ---------- TV cabinet + TV (north wall, east of desk) ---------- */
export function buildTV(room) {
  const g = new THREE.Group(); room.add(g);
  const cx = 1.5, cz = -1.72;
  box(0.85, 0.92, 0.42, M.lightWood, cx, 0.49, cz, g);
  box(0.89, 0.04, 0.46, M.lightWoodPlain, cx, 0.97, cz, g);
  box(0.015, 0.7, 0.02, M.darkWood, cx, 0.5, cz+0.215, g, false);
  for (const s of [-1,1]) cyl(0.011, 0.011, 0.15, M.metal, cx + s*0.06, 0.58, cz+0.24, g, 10);
  box(0.78, 0.06, 0.36, M.darkWood, cx, 0.03, cz, g);

  const tv = new THREE.Group(); tv.position.set(cx, 0.99, cz-0.03); tv.rotation.y = -0.04; g.add(tv);
  box(0.4, 0.025, 0.18, M.black, 0, 0.013, 0.02, tv);
  box(0.07, 0.1, 0.05, M.black, 0, 0.07, 0, tv);
  box(0.95, 0.64, 0.045, M.black, 0, 0.43, 0, tv);
  const tvFace = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.57), M.tvScreen);
  tvFace.position.set(0, 0.43, 0.024); tv.add(tvFace);
  return g;
}
