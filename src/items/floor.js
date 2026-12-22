import * as THREE from 'three';
import { RW, RD } from '../core/constants.js';
import { floorTex } from '../core/textures.js';
import { mat } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- floor: base slab + tiled floor ---------- */
export function buildFloor(room) {
  box(RW+0.5, 0.12, RD+0.5, mat(0xf3e9e4,0.9), 0, -0.11, 0, room, false);
  const floor = box(RW, 0.1, RD,
    new THREE.MeshStandardMaterial({ map:floorTex, roughness:0.85, envMapIntensity:0.3 }),
    0, -0.05, 0, room, false);
  return floor;
}
