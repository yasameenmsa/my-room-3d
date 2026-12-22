import * as THREE from 'three';
import { screenTex, weaveCream, weaveBrown } from '../core/textures.js';
import { M, mat } from '../core/materials.js';
import { box, cyl } from '../core/helpers.js';

/* ---------- desk + monitor + chair (under window) ---------- */
export function buildDesk(room) {
  const g = new THREE.Group(); room.add(g);
  const cx = -0.16, cz = -1.62;
  box(1.3, 0.05, 0.52, M.deskWood, cx, 0.74, cz, g);
  box(0.045, 0.72, 0.46, M.deskSide, cx-0.62, 0.36, cz, g);
  box(0.045, 0.72, 0.46, M.deskSide, cx+0.62, 0.36, cz, g);
  box(1.2, 0.1, 0.03, M.deskSide, cx, 0.64, cz+0.22, g);

  const mon = new THREE.Group(); mon.position.set(cx-0.18, 0.765, cz-0.1); mon.rotation.y = 0.06; g.add(mon);
  box(0.22, 0.02, 0.16, M.black, 0, 0.01, 0, mon);
  box(0.05, 0.14, 0.04, M.black, 0, 0.09, -0.02, mon);
  const bezel = box(0.6, 0.38, 0.03, M.black, 0, 0.32, 0, mon);
  bezel.rotation.x = -0.06;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.33),
    new THREE.MeshStandardMaterial({ map:screenTex, emissive:0xffffff, emissiveMap:screenTex, emissiveIntensity:0.9, roughness:0.6 }));
  scr.position.set(0, 0.32, 0.017); scr.rotation.x = -0.06; mon.add(scr);

  box(0.44, 0.02, 0.15, M.white, cx-0.14, 0.775, cz+0.14, g); // keyboard
  const laptop = box(0.34, 0.025, 0.24, M.black, cx+0.3, 0.78, cz-0.04, g); // closed laptop beside the monitor
  laptop.rotation.y = 0.08;

  // woven dining chair at the desk (chairfromfront/side/back/top photos):
  // cream woven seat, two-tone woven back (brown lower / cream upper on the front,
  // all-cream on the back), chrome tube frame
  const chair = new THREE.Group(); chair.position.set(cx-0.1, 0, cz+0.55); chair.rotation.y = 0.12; g.add(chair);
  const seatMat = new THREE.MeshStandardMaterial({ map:weaveCream, roughness:0.9, envMapIntensity:0.25 });
  const backBrownMat = new THREE.MeshStandardMaterial({ map:weaveBrown, roughness:0.9, envMapIntensity:0.25 });
  const trimMat = mat(0x5a4a3e, 0.7);
  box(0.48, 0.03, 0.46, trimMat, 0, 0.44, 0, chair);                     // seat base trim
  box(0.46, 0.055, 0.44, seatMat, 0, 0.48, 0, chair);                    // cream woven seat
  const backG = new THREE.Group(); backG.position.set(0, 0.5, 0.2); backG.rotation.x = 0.13; chair.add(backG);
  box(0.44, 0.4, 0.04, backBrownMat, 0, 0.22, 0, backG);                 // lower back panel (brown front)
  box(0.44, 0.22, 0.04, seatMat, 0, 0.52, 0.005, backG);                 // upper back panel (cream front)
  box(0.44, 0.62, 0.015, seatMat, 0, 0.34, 0.028, backG);                // cream rear cover (back view)
  for (const s of [-1,1]) {
    cyl(0.013, 0.013, 0.46, M.metal, s*0.19, 0.23, -0.17, chair, 10);    // front legs
    const up = cyl(0.013, 0.013, 0.95, M.metal, s*0.2, 0.47, 0.22, chair, 10); // rear leg + back upright
    up.rotation.x = 0.13;
  }
  return g;
}
