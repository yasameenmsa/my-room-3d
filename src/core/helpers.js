import * as THREE from 'three';
import { scene } from './renderer.js';

/* ---------- geometry helpers ---------- */
export function box(w,h,d, material, x,y,z, parent=scene, cast=true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material);
  m.position.set(x,y,z);
  m.castShadow = cast; m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function cyl(r1,r2,h, material, x,y,z, parent=scene, seg=20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg), material);
  m.position.set(x,y,z);
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function wavyCurtain(wd, ht, material, x,y,z, parent, phase=0) {
  const geo = new THREE.PlaneGeometry(wd, ht, 28, 1);
  const pos = geo.attributes.position;
  for (let i=0;i<pos.count;i++) {
    const px = pos.getX(i);
    pos.setZ(i, Math.sin((px/wd)*Math.PI*9 + phase) * 0.035);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, material);
  m.position.set(x,y,z);
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
