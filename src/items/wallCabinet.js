import * as THREE from 'three';
import { RW } from '../core/constants.js';
import { M, mat } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- white wall cabinet (WALL 2, east wall — empty space below it) ---------- */
export function buildWallCabinet(room) {
  const g = new THREE.Group();
  g.position.set(RW/2-0.23, 2.12, -1.45);
  g.rotation.y = -Math.PI/2; // front faces west into the room
  room.add(g);
  box(0.85, 0.68, 0.34, M.white, 0, 0, 0, g);
  box(0.015, 0.56, 0.015, mat(0xd8d2c8,0.8), 0, 0, 0.175, g, false);
  for (const s of [-1,1]) {
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), M.lightWoodPlain);
    knob.position.set(s*0.07, 0, 0.19); knob.castShadow = true; g.add(knob);
  }
  return g;
}
