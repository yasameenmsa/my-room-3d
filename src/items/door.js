import * as THREE from 'three';
import { RD } from '../core/constants.js';
import { greyDoorTex } from '../core/textures.js';
import { M } from '../core/materials.js';
import { box, cyl } from '../core/helpers.js';

/* ---------- entrance door: grey patterned leaf in the NORTH doorway ----------
   Open  : leaf swung flat against the west wall (thefirstwall photos)
   Closed: leaf sitting in the doorway, flush with the north wall */
const DOOR_OPEN = -Math.PI/2 + 0.04;
const DOOR_CLOSED = 0;
const DOOR_SWING_MS = 900;

function easeInOut(t) { return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2; }

export function buildDoor(room) {
  const leafMat = new THREE.MeshStandardMaterial({ map:greyDoorTex, roughness:0.65, envMapIntensity:0.4 });
  const hinge = new THREE.Group();
  hinge.position.set(-2.5, 0, -RD/2+0.06);
  hinge.rotation.y = DOOR_OPEN; // starts open flat against the west wall
  room.add(hinge);
  box(0.82, 2.06, 0.05, leafMat, 0.41, 1.05, 0, hinge, false);
  const handle = cyl(0.014, 0.014, 0.16, M.metal, 0.72, 1.02, 0.055, hinge, 10);
  handle.rotation.z = Math.PI/2;
  handle.castShadow = false;
  box(0.05, 0.14, 0.03, M.metal, 0.72, 1.02, 0.035, hinge, false);

  let isOpen = true;
  let anim = null;

  function setOpen(open) {
    open = !!open;
    if (open === isOpen && !anim) return isOpen;
    isOpen = open;
    anim = {
      start: performance.now(), dur: DOOR_SWING_MS,
      from: hinge.rotation.y, to: open ? DOOR_OPEN : DOOR_CLOSED,
    };
    return isOpen;
  }
  function toggle() { return setOpen(!isOpen); }

  function update() {
    if (!anim) return;
    const t = Math.min((performance.now() - anim.start) / anim.dur, 1);
    hinge.rotation.y = anim.from + (anim.to - anim.from) * easeInOut(t);
    if (t >= 1) { hinge.rotation.y = anim.to; anim = null; }
  }

  return {
    group: hinge,
    setOpen, toggle, update,
    get isOpen() { return isOpen; },
  };
}
