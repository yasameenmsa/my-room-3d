import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { M } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- dark-framed rectangular mirror on the north wall by the doorway (photo 21-34-40) ---------- */
export function buildSideMirror(room) {
  const g = new THREE.Group(); g.position.set(-1.43, 1.4, -RD/2+0.09); room.add(g);
  box(0.36, 0.95, 0.04, M.darkFrame, 0, 0, 0, g, false);
  const mir = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.86), M.mirror);
  mir.position.z = 0.022;
  g.add(mir);
  return g;
}
