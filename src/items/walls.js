import * as THREE from 'three';
import { RW, RD, WH, WT } from '../core/constants.js';
import { M, mat } from '../core/materials.js';
import { box } from '../core/helpers.js';

/* ---------- walls ---------- */
export const frontWallMats = [];

export function ghostWallMat() {
  const m = M.wallPink.clone();
  frontWallMats.push(m);
  return m;
}

function wallSeg(w,h,d, material, x,y,z, room) {
  const m = box(w,h,d, material, x,y,z, room, false);
  m.receiveShadow = true;
  return m;
}

export function buildWalls(room) {
  const walls = {};
  function wallGroup(name) {
    const g = new THREE.Group();
    g.name = name;
    room.add(g);
    walls[name] = g;
    return g;
  }

  // NORTH wall (z=-RD/2): doorway opening at the west corner (0.89 wide) h2.1 + window y[0.85,2.15]
  {
    const north = wallGroup('North wall');
    const z = -RD/2, mt = M.wallPink;
    wallSeg(0.89, WH-2.1, WT, mt, -2.155, (WH+2.1)/2, z, north);
    wallSeg(0.8, WH, WT, mt, -1.31, WH/2, z, north);
    wallSeg(1.7, 0.85, WT, mt, -0.06, 0.425, z, north);
    wallSeg(1.7, WH-2.15, WT, mt, -0.06, (WH+2.15)/2, z, north);
    wallSeg(1.81, WH, WT, mt, 1.695, WH/2, z, north);
    // doorway trim (dark)
    box(0.06, 2.12, 0.18, M.darkFrame, -1.74, 1.06, z, north, false);
    box(0.95, 0.06, 0.18, M.darkFrame, -2.155, 2.13, z, north, false);
    // pale wall of the next room, glimpsed through the doorway
    box(1.7, 2.3, 0.05, mat(0xdcc9c2,0.95), -2.16, 1.15, -2.75, north, false);
    // skirting
    box(RW, 0.09, 0.02, M.skirting, 0, 0.045, -RD/2+0.07, north, false);
  }
  // EAST wall (x=RW/2) solid — the entrance door is in the north wall (annotated reference)
  {
    const east = wallGroup('East wall');
    wallSeg(WT, WH, RD, M.wallPink, RW/2, WH/2, 0, east);
    box(0.02, 0.09, RD, M.skirting, RW/2-0.07, 0.045, 0, east, false);
  }
  // SOUTH wall (z=RD/2) solid — ghost in cutaway
  {
    const south = wallGroup('South wall');
    wallSeg(RW, WH, WT, ghostWallMat(), 0, WH/2, RD/2, south);
  }
  // WEST wall (x=-RW/2) solid — ghost in cutaway
  {
    const west = wallGroup('West wall');
    wallSeg(WT, WH, RD, ghostWallMat(), -RW/2, WH/2, 0, west);
  }

  return { frontWallMats, walls };
}
