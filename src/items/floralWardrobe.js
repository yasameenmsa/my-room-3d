import * as THREE from 'three';
import { floralTex } from '../core/textures.js';
import { mat } from '../core/materials.js';
import { box, wavyCurtain } from '../core/helpers.js';

/* ---------- floral-curtain wardrobe (west wall, south corner — reaches the south wall,
   fully closed floral fabric front from floor to top, nothing sticking out) ---------- */
export function buildFloralWardrobe(room) {
  const g = new THREE.Group();
  g.position.set(-2.28, 0, 1.27); // south end flush with the third (south) wall
  g.rotation.y = Math.PI/2; // local +z (front) -> world +x (east, into the room)
  room.add(g);
  const frameMat = mat(0xe8e4da, 0.6);
  // cabinet size: 180 cm high x 50 cm deep (user's measurements), plain closed body
  box(1.30, 1.80, 0.46, frameMat, 0, 0.90, 0, g);
  // floral satin curtain covering the whole front, closed to every edge
  const floralMat = new THREE.MeshStandardMaterial({ map:floralTex, roughness:0.38, side:THREE.DoubleSide, envMapIntensity:0.7 });
  wavyCurtain(1.34, 1.84, floralMat, 0, 0.92, 0.28, g, 0.8);
  return g;
}
