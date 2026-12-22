import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { bedTex } from '../core/textures.js';
import { M, mat } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- single bed (south wall) against the wall directly — no backrest.
   Light-wood carved headboard (east end, next to the small screen cabinet),
   lower footboard (west end), pink floral bedspread with magenta centre band,
   magenta pillow by the headboard (reference photos). ---------- */
export function buildBed(room) {
  const g = new THREE.Group(); room.add(g);
  const cz = 1.48, cx = -0.45; // bed centre; length along x, back flush to the south wall
  box(2.0, 0.28, 0.91, M.deskWood, cx, 0.2, cz, g);                        // light-wood frame: 200 x 91 cm (user's bed)
  box(1.96, 0.22, 0.87, M.cream, cx, 0.43, cz, g);                         // mattress
  const blanketMat = new THREE.MeshStandardMaterial({ map:bedTex, roughness:0.95, envMapIntensity:0.2 });
  const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.99, 0.09, 0.9), blanketMat);
  blanket.position.set(cx, 0.565, cz);
  blanket.castShadow = true; blanket.receiveShadow = true;
  g.add(blanket);
  // spread hanging over the room side and both ends, almost to the floor
  box(1.99, 0.42, 0.025, blanketMat, cx, 0.4, cz-0.4625, g);
  box(0.025, 0.42, 0.9, blanketMat, cx-1.055, 0.4, cz, g);
  box(0.025, 0.42, 0.9, blanketMat, cx+1.0075, 0.4, cz, g);

  // LIGHT-WOOD headboard (east end, arched + carved shell ornament) and lower
  // footboard (west), with square posts and large ball finials
  {
    const boardShape = (wd, ht) => {
      const s = new THREE.Shape();
      const hw = wd/2;
      s.moveTo(-hw, 0); s.lineTo(-hw, ht*0.72);
      s.quadraticCurveTo(-hw, ht*0.94, 0, ht);
      s.quadraticCurveTo(hw, ht*0.94, hw, ht*0.72);
      s.lineTo(hw, 0); s.closePath();
      return s;
    };
    const carveMat = mat(0xa97c50, 0.6);
    const mkBoard = (wd, ht, x, faceWest, ornate) => {
      const grp = new THREE.Group();
      grp.position.set(x, 0, cz);
      grp.rotation.y = faceWest ? -Math.PI/2 : Math.PI/2;
      g.add(grp);
      const board = new THREE.Mesh(
        new THREE.ExtrudeGeometry(boardShape(wd, ht), { depth:0.04, bevelEnabled:false }), M.deskWood);
      board.position.z = -0.02;
      board.castShadow = true; board.receiveShadow = true;
      grp.add(board);
      // recessed arch panel
      const inner = new THREE.Mesh(new THREE.ShapeGeometry(boardShape(wd*0.8, ht*0.84)), carveMat);
      inner.position.set(0, ht*0.06, 0.021);
      grp.add(inner);
      const inner2 = new THREE.Mesh(new THREE.ShapeGeometry(boardShape(wd*0.7, ht*0.72)), M.deskWood);
      inner2.position.set(0, ht*0.09, 0.023);
      grp.add(inner2);
      if (ornate) {
        // carved shell / fan ornament at the top centre of the headboard
        const orn = new THREE.Group();
        orn.position.set(0, ht*0.76, 0.03);
        grp.add(orn);
        const mid = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), carveMat);
        mid.scale.set(0.1, 0.12, 0.035);
        orn.add(mid);
        for (const s of [-1,1]) for (let k=1;k<=3;k++) {
          const p = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), carveMat);
          p.scale.set(0.05, 0.11, 0.03);
          p.position.set(s*k*0.05, 0.012*k, 0);
          p.rotation.z = -s*0.5*k;
          orn.add(p);
        }
      }
    };
    mkBoard(0.91, 1.06, cx+1.02, true, true);    // headboard at the east (screen) end, facing the bed
    mkBoard(0.91, 0.72, cx-1.02, false, false);  // lower footboard at the west end
    for (const s of [-1,1]) {
      box(0.07, 0.98, 0.07, M.deskWood, cx+1.02, 0.49, cz + s*0.44, g); // head posts
      const hb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), M.deskWood);
      hb.position.set(cx+1.02, 1.03, cz + s*0.44); hb.castShadow = true; g.add(hb);
      box(0.07, 0.8, 0.07, M.deskWood, cx-1.02, 0.4, cz + s*0.44, g);   // foot posts
      const fb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), M.deskWood);
      fb.position.set(cx-1.02, 0.85, cz + s*0.44); fb.castShadow = true; g.add(fb);
    }
  }

  // pillow at the headboard (east) end, made from the same floral bedspread fabric
  const pillowTex = bedTex.clone();
  pillowTex.needsUpdate = true;
  pillowTex.repeat.set(0.33, 0.6);   // sample only the light-pink floral zone
  pillowTex.offset.set(0.01, 0.18);
  const pillowMat = new THREE.MeshStandardMaterial({ map:pillowTex, roughness:0.95, envMapIntensity:0.2 });
  const pillow = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.15, 0.42, 5, 0.06), pillowMat);
  pillow.position.set(cx+0.62, 0.67, cz+0.02);
  pillow.rotation.y = Math.PI/2 + 0.05;
  pillow.castShadow = true; pillow.receiveShadow = true;
  g.add(pillow);

  // small screen on a low cabinet at the east end of the single bed (video pan + photos #4/#10)
  box(0.5, 0.42, 0.3, M.darkWood, 0.95, 0.21, 1.78, g);
  box(0.46, 0.34, 0.03, M.black, 0.95, 0.62, 1.8, g);
  const sface = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.28), M.tvScreen);
  sface.position.set(0.95, 0.62, 1.785); sface.rotation.y = Math.PI;
  g.add(sface);
  return g;
}
