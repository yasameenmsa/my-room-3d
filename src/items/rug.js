import * as THREE from 'three';
import { rugTex } from '../core/textures.js';

/* ---------- big centre rug (photos 21-32-46 / 21-34-40) ---------- */
export function buildRug(room) {
  const rug = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.02, 2.3),
    new THREE.MeshStandardMaterial({ map:rugTex, roughness:0.98, envMapIntensity:0.15 }));
  rug.position.set(0.1, 0.012, 0.25);
  rug.receiveShadow = true;
  room.add(rug);
  return rug;
}
