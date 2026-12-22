import * as THREE from 'three';
import { RW } from '../core/constants.js';
import { M, mat } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- tall narrow mirror on the WEST wall near the door — first thing seen on
   entering, with the floral wardrobe further along the same wall ---------- */
export function buildTallMirror(room) {
  const tallMirror = new THREE.Group();
  tallMirror.position.set(-RW/2+0.09, 1.18, -0.62);
  tallMirror.rotation.y = Math.PI/2; // front faces east into the room
  room.add(tallMirror);
  box(0.56, 1.72, 0.035, mat(0xa67c52,0.6), 0, 0, 0, tallMirror, false);
  const mir = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 1.62), M.mirror);
  mir.position.z = 0.02;
  tallMirror.add(mir);
  return tallMirror;
}
