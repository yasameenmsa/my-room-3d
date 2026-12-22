import * as THREE from 'three';
import { lightWood, deskWood } from './textures.js';

/* ---------- material helpers ---------- */
export function mat(color, rough=0.85, metal=0, extra={}) {
  return new THREE.MeshStandardMaterial({
    color, roughness:rough, metalness:metal, envMapIntensity:0.35, ...extra
  });
}

export const M = {
  wallPink:   mat(0xf0bccd, 0.95),
  skirting:   mat(0xffffff, 0.8),
  lightWood:  new THREE.MeshStandardMaterial({ map:lightWood, roughness:0.7, envMapIntensity:0.4 }),
  lightWoodPlain: mat(0xdcc096, 0.7),
  deskWood:   new THREE.MeshStandardMaterial({ map:deskWood, roughness:0.65, envMapIntensity:0.4 }),
  deskSide:   mat(0xa08a72, 0.8),
  darkWood:   mat(0x3d2b28, 0.45),
  white:      mat(0xf7f4ef, 0.75),
  black:      mat(0x17171a, 0.35),
  tvScreen:   mat(0x0b0d12, 0.12, 0.4, { envMapIntensity:1.1 }),
  metal:      mat(0xb9bdc2, 0.3, 0.9, { envMapIntensity:1.0 }),
  gold:       mat(0xc9a24d, 0.3, 0.9, { envMapIntensity:1.1 }),
  mirror:     mat(0xcfe0e6, 0.06, 0.95, { envMapIntensity:1.4, emissive:0x8fa8b0, emissiveIntensity:0.20 }),
  cream:      mat(0xf6ead9, 0.95),
  beige:      mat(0xd8c9ae, 0.85),
  darkFrame:  mat(0x2e2226, 0.6),
  greyCushion: mat(0x6f6a66, 0.95),
  glass:      mat(0xbfe0ea, 0.08, 0.2, { transparent:true, opacity:0.3, envMapIntensity:1.2 }),
  sky:        mat(0xdff2fa, 1, 0, { emissive:0xbfe3f2, emissiveIntensity:0.55 }),
};
