import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { pinkCurtainTex, maroonCurtainTex } from '../core/textures.js';
import { M } from '../core/materials.js';
import { box, cyl, wavyCurtain } from '../core/helpers.js';

/* ---------- window + curtains (north wall) ---------- */
export function buildWindow(room) {
  const g = new THREE.Group(); room.add(g);
  const cx = -0.06, sillY = 0.85, topY = 2.15, wW = 1.7, cz = -RD/2;
  const sky = box(wW+0.5, topY-sillY+0.6, 0.04, M.sky, cx, (sillY+topY)/2, cz-0.28, g, false);
  sky.receiveShadow = false;
  box(wW+0.1, 0.07, 0.16, M.white, cx, topY+0.02, cz, g, false);
  box(wW+0.16, 0.06, 0.22, M.white, cx, sillY-0.02, cz+0.02, g, false);
  box(0.07, topY-sillY, 0.14, M.white, cx-wW/2, (sillY+topY)/2, cz, g, false);
  box(0.07, topY-sillY, 0.14, M.white, cx+wW/2, (sillY+topY)/2, cz, g, false);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(wW, topY-sillY), M.glass);
  glass.position.set(cx, (sillY+topY)/2, cz);
  g.add(glass);

  const rodY = 2.3;
  const rod = cyl(0.016, 0.016, 2.6, M.darkWood, cx, rodY, cz+0.24, g);
  rod.rotation.z = Math.PI/2;
  for (const s of [-1,1]) {
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 12), M.darkWood);
    fin.position.set(cx + s*1.32, rodY, cz+0.24); g.add(fin);
  }
  const maroonMat = new THREE.MeshStandardMaterial({ map:maroonCurtainTex, roughness:0.95, side:THREE.DoubleSide, envMapIntensity:0.2 });
  const pinkMat   = new THREE.MeshStandardMaterial({ map:pinkCurtainTex,   roughness:0.95, side:THREE.DoubleSide, envMapIntensity:0.2 });
  // long pink side drapes (photo 21-32-46: pink drape hangs almost to the floor)
  wavyCurtain(0.5, 1.45, pinkMat, cx-0.8, 1.575, cz+0.22, g, 1.2);
  wavyCurtain(0.5, 1.45, pinkMat, cx+0.82, 1.575, cz+0.22, g, 2.6);
  // dark maroon centre panel covering only the lower-middle of the window,
  // bright window top left visible above it (thefirstwall photos)
  wavyCurtain(0.95, 0.72, maroonMat, cx, 1.21, cz+0.12, g, 0.4);
  return g;
}
