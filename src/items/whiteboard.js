import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { mat } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- small whiteboard below the book niche, on the hat (west) side ---------- */
export function buildWhiteboard(southDecor) {
  const g = new THREE.Group();
  southDecor.add(g);
  const zWall = RD/2 - 0.06;
  box(0.78, 0.52, 0.03, mat(0xf7f4ef,0.75), -1.18, 1.26, zWall, g, false);
  const board = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.44), mat(0xeef3f2,0.5));
  board.position.set(-1.18, 1.26, zWall-0.02); board.rotation.y = Math.PI;
  g.add(board);
  return g;
}
