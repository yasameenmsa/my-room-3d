import * as THREE from 'three';
import { renderer, scene, camera, controls } from './core/renderer.js';
import { createLabels } from './labels.js';
import { createNavigator } from './views.js';
import { createUI } from './ui.js';

/* one module per item — room shell */
import { buildFloor } from './items/floor.js';
import { buildWalls } from './items/walls.js';
import { buildCeiling } from './items/ceiling.js';
import { buildRug } from './items/rug.js';

/* wall 1 (north): door + side mirror + window + desk/chair + TV/cabinet */
import { buildWindow } from './items/window.js';
import { buildDesk } from './items/desk.js';
import { buildTV } from './items/tv.js';
import { buildSideMirror } from './items/sideMirror.js';

/* wall 2 (east): white wall cabinet, light 4-door wardrobe, dark wardrobe */
import { buildWallCabinet } from './items/wallCabinet.js';
import { buildLightWardrobe } from './items/lightWardrobe.js';
import { buildDarkWardrobe } from './items/darkWardrobe.js';

/* wall 3 (south): bed + small-screen cabinet, book niche, whiteboard, mirrors, hat */
import { buildBed } from './items/bed.js';
import { buildBookNiche } from './items/bookNiche.js';
import { buildWhiteboard } from './items/whiteboard.js';
import { buildHeartMirror } from './items/heartMirror.js';
import { buildStrawHat } from './items/strawHat.js';

/* wall 4 (west): floral wardrobe, door, tall mirror */
import { buildFloralWardrobe } from './items/floralWardrobe.js';
import { buildDoor } from './items/door.js';
import { buildTallMirror } from './items/tallMirror.js';

/* ---------- assemble the room ---------- */
const room = new THREE.Group();
scene.add(room);
const southDecor = new THREE.Group(); // fades in cutaway
room.add(southDecor);

/* every hideable item is registered here (click it in 3D to hide, "Show all" restores) */
const items = [];
function registerItem(name, object) {
  object.userData.itemName = name;
  items.push({ name, object });
  return object;
}

// room shell — floor and ceiling are fixed; each wall is clickable/hideable
buildFloor(room);
const { frontWallMats, walls } = buildWalls(room);
buildCeiling(room);
for (const [name, group] of Object.entries(walls)) registerItem(name, group);

// furniture / decor — one registered item per file
registerItem('Rug', buildRug(room));

// wall 1 (north)
registerItem('Window', buildWindow(room));
registerItem('Desk', buildDesk(room));
registerItem('TV', buildTV(room));
registerItem('Side mirror', buildSideMirror(room));

// wall 2 (east)
registerItem('Wall cabinet', buildWallCabinet(room));
registerItem('Light wardrobe', buildLightWardrobe(room));
registerItem('Dark wardrobe', buildDarkWardrobe(room));

// wall 3 (south)
registerItem('Bed', buildBed(room));
registerItem('Book niche', buildBookNiche(southDecor));
registerItem('Whiteboard', buildWhiteboard(southDecor));
registerItem('Heart mirror', buildHeartMirror(southDecor));
registerItem('Straw hat', buildStrawHat(southDecor));

// wall 4 (west)
registerItem('Floral wardrobe', buildFloralWardrobe(room));
const door = buildDoor(room);
registerItem('Door', door.group);
registerItem('Tall mirror', buildTallMirror(room));

const itemsByName = Object.fromEntries(items.map(({ name, object }) => [name, object]));

/* ---------- labels, views, UI ---------- */
const labels = createLabels({ camera, southDecor, itemsByName });

let ui;
const navigator = createNavigator({
  camera, controls,
  onView: (name) => {
    if (name === 'bed') ui.setCutaway(false);
    if (name === 'overview') ui.setCutaway(true);
  },
});
ui = createUI({ renderer, scene, camera, controls, frontWallMats, southDecor, navigator, labels, door, items });

/* ---------- main loop ---------- */
function animate() {
  requestAnimationFrame(animate);
  navigator.update();
  door.update();
  controls.update();
  renderer.render(scene, camera);
  labels.updateLabels();
}
animate();

addEventListener('resize', () => {
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

/* hook for automated verification */
window.__room3d = {
  goToView: navigator.goToView, setCutaway: ui.setCutaway, toggleDoor: ui.toggleDoor,
  showAll: ui.showAllItems, items, door, scene, camera, controls,
};
