import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { M } from '../core/materials.js';

/* ---------- vertical oval mirror overlapping the whiteboard's niche-side edge ---------- */
export function buildOvalMirror(southDecor) {
  const zWall = RD/2 - 0.06;
  const oval = new THREE.Group(); oval.position.set(-0.82, 1.16, zWall-0.045); southDecor.add(oval);
  const oring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.015, 10, 40), M.gold);
  oring.scale.y = 1.55; oval.add(oring);
  const oglass = new THREE.Mesh(new THREE.CircleGeometry(0.17, 40), M.mirror);
  oglass.scale.y = 1.55; oglass.rotation.y = Math.PI; oval.add(oglass);
  return oval;
}
