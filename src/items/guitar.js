import * as THREE from 'three';
import { lightWood } from '../core/textures.js';
import { M, mat } from '../core/materials.js';
import { box, cyl } from '../core/helpers.js';

/* ---------- guitar leaning against the floral wardrobe front (photo 21-49-26 #3) ---------- */
export function buildGuitar(room) {
  const lean = new THREE.Group();
  lean.position.set(-1.78, 0, 1.35);
  lean.rotation.z = 0.15; // top tips toward the wardrobe (west)
  room.add(lean);
  const g = new THREE.Group(); g.rotation.y = Math.PI/2; lean.add(g); // flat face toward the room (east)
  const gMat = new THREE.MeshStandardMaterial({ map:lightWood, roughness:0.55, envMapIntensity:0.5 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.5, 26, 20), gMat);
  body.scale.set(0.46, 0.52, 0.14);
  body.position.y = 0.3;
  body.castShadow = true; body.receiveShadow = true;
  g.add(body);
  const upper = new THREE.Mesh(new THREE.SphereGeometry(0.5, 26, 20), gMat);
  upper.scale.set(0.38, 0.3, 0.13);
  upper.position.y = 0.52;
  upper.castShadow = true; upper.receiveShadow = true;
  g.add(upper);
  const hole = cyl(0.055, 0.055, 0.02, mat(0x241a14,0.9), 0, 0.52, 0.06, g, 20);
  hole.rotation.x = Math.PI/2;
  hole.castShadow = false;
  box(0.09, 0.5, 0.045, M.darkWood, 0, 0.9, -0.01, g);   // neck
  box(0.07, 0.16, 0.04, M.darkWood, 0, 1.19, -0.01, g);  // headstock
  return lean;
}
