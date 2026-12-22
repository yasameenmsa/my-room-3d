import * as THREE from 'three';
import { RW, RD, WH } from '../core/constants.js';
import { M, mat } from '../core/materials.js';
import { box, cyl } from '../core/helpers.js';

/* ---------- ceiling + fluorescent tube light ----------
   visible only from inside (normal faces down, backface-culled from above)
   so the dollhouse overview stays open while interior views get a ceiling + tube light */
export function buildCeiling(room) {
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(RW, RD),
    new THREE.MeshStandardMaterial({ color:0xf7f1ea, roughness:0.95, emissive:0xfff3e4, emissiveIntensity:0.18 }));
  ceil.rotation.x = Math.PI/2;
  ceil.position.y = WH;
  ceil.receiveShadow = false;
  room.add(ceil);

  const g = new THREE.Group(); g.position.set(-0.2, WH-0.04, 0.05); room.add(g);
  box(1.25, 0.03, 0.09, mat(0xdcdcdc,0.6), 0, 0.02, 0, g, false); // fluorescent housing
  const tube = cyl(0.02, 0.02, 1.12,
    mat(0xffffff, 0.4, 0, { emissive:0xffffff, emissiveIntensity:2.2 }), 0, -0.015, 0, g, 14);
  tube.rotation.z = Math.PI/2;
  tube.castShadow = false;
  for (const s of [-1,1]) box(0.04, 0.05, 0.06, M.white, s*0.45, 0.05, 0, g, false);
  const glow = new THREE.PointLight(0xfff6e8, 5, 8, 1.8);
  glow.position.set(0, -0.3, 0);
  g.add(glow);
  return g;
}
