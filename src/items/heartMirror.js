import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { M, mat } from '../core/materials.js';

/* ---------- heart-shaped mirror left of the niche ---------- */
export function buildHeartMirror(southDecor) {
  const g = new THREE.Group();
  southDecor.add(g);
  const zWall = RD/2 - 0.06;
  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, -0.55);
  heartShape.bezierCurveTo(-0.75, 0.02, -0.5, 0.62, 0, 0.34);
  heartShape.bezierCurveTo(0.5, 0.62, 0.75, 0.02, 0, -0.55);
  const heartGold = new THREE.Mesh(new THREE.ShapeGeometry(heartShape), M.gold);
  heartGold.scale.set(0.34, 0.34, 1);
  heartGold.position.set(1.02, 1.86, zWall+0.005); heartGold.rotation.y = Math.PI;
  g.add(heartGold);
  const heartDark = new THREE.Mesh(new THREE.ShapeGeometry(heartShape), mat(0x4a3438,0.25,0.6,{envMapIntensity:1.0}));
  heartDark.scale.set(0.27, 0.27, 1);
  heartDark.position.set(1.02, 1.86, zWall-0.012); heartDark.rotation.y = Math.PI;
  g.add(heartDark);
  return g;
}
