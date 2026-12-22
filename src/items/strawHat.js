import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { M, mat } from '../core/materials.js';
import { box, cyl } from '../core/helpers.js';

/* ---------- straw hat with a pink cap hanging on the wall, right of the niche ---------- */
export function buildStrawHat(southDecor) {
  const zWall = RD/2 - 0.06;
  const hat = new THREE.Group(); hat.position.set(-1.42, 1.9, zWall-0.04); southDecor.add(hat);
  const brim = cyl(0.17, 0.18, 0.015, mat(0xe9dfc9,0.95), 0, 0, 0, hat, 28);
  brim.rotation.x = Math.PI/2;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), mat(0xf2a9bf,0.95));
  cap.scale.set(0.19, 0.23, 0.12);
  cap.position.set(0, 0, -0.035);
  cap.castShadow = true;
  hat.add(cap);
  box(0.045, 0.36, 0.012, mat(0xf2c4d4,0.95), 0.02, -0.33, -0.02, hat, false); // hanging ribbon
  const hook = cyl(0.008, 0.008, 0.07, M.darkWood, 0, 0.22, 0.015, hat, 8);
  hook.rotation.x = Math.PI/2;
  return hat;
}
