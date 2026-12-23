import * as THREE from 'three';

/* ---------- UI wiring ---------- */
export function createUI({ renderer, scene, camera, controls, frontWallMats, southDecor, navigator, labels, door, items }) {
  // hide / show the on-screen text (title + legend) — handy on phones
  const infoCards = [document.getElementById('titleCard'), document.getElementById('legend')];
  const btnInfo = document.getElementById('btnInfo');
  function setInfoVisible(on) {
    infoCards.forEach(c => c.classList.toggle('info-hidden', !on));
    btnInfo.style.display = on ? 'none' : 'flex';
  }
  document.querySelectorAll('[data-close-info]').forEach(b =>
    b.addEventListener('click', () => setInfoVisible(false)));
  btnInfo.addEventListener('click', () => setInfoVisible(true));

  // camera preset buttons
  document.querySelectorAll('#controls button[data-view]').forEach(b =>
    b.addEventListener('click', () => navigator.goToView(b.dataset.view)));

  // labels toggle
  const btnLabels = document.getElementById('btnLabels');
  btnLabels.addEventListener('click', () => {
    const on = labels.toggle();
    btnLabels.classList.toggle('active', on);
  });

  // cutaway / full walls toggle
  let cutawayOn = true;
  const btnWalls = document.getElementById('btnWalls');
  function setCutaway(on) {
    cutawayOn = on;
    frontWallMats.forEach(m => {
      m.transparent = on;
      m.opacity = on ? 0.13 : 1;
      m.depthWrite = !on;
      m.needsUpdate = true;
    });
    southDecor.visible = !on; // niche / books / whiteboard / small mirrors live on the south wall
    btnWalls.classList.toggle('active', on);
    btnWalls.textContent = on ? 'Cutaway walls' : 'Full walls';
  }
  btnWalls.addEventListener('click', () => setCutaway(!btnWalls.classList.contains('active')));
  setCutaway(true);

  // door open / close button
  const btnDoor = document.getElementById('btnDoor');
  function syncDoorButton() {
    const open = door.isOpen;
    btnDoor.classList.toggle('active', open);
    btnDoor.textContent = open ? 'Open door' : 'Closed door';
  }
  function toggleDoor() { door.toggle(); syncDoorButton(); }
  btnDoor.addEventListener('click', toggleDoor);

  // click any item in 3D to hide it
  const btnShowAll = document.getElementById('btnShowAll');
  function hiddenCount() { return items.filter(({ object }) => !object.visible).length; }
  function syncShowAll() {
    const n = hiddenCount();
    btnShowAll.textContent = n ? `Show all (${n})` : 'Show all';
    btnShowAll.classList.toggle('active', n > 0);
  }
  function showAllItems() {
    items.forEach(({ object }) => { object.visible = true; });
    syncShowAll();
  }
  btnShowAll.addEventListener('click', showAllItems);

  // confirmation dialog before hiding anything
  const confirmOverlay = document.getElementById('confirmOverlay');
  const confirmText = document.getElementById('confirmText');
  const btnConfirmHide = document.getElementById('btnConfirmHide');
  const btnConfirmCancel = document.getElementById('btnConfirmCancel');
  let pendingItem = null;
  function askHide(root) {
    pendingItem = root;
    confirmText.textContent = `Hide "${root.userData.itemName}"?`;
    confirmOverlay.style.display = 'flex';
  }
  function closeConfirm() {
    pendingItem = null;
    confirmOverlay.style.display = 'none';
  }
  btnConfirmHide.addEventListener('click', () => {
    if (pendingItem) { pendingItem.visible = false; syncShowAll(); }
    closeConfirm();
  });
  btnConfirmCancel.addEventListener('click', closeConfirm);
  confirmOverlay.addEventListener('click', e => { if (e.target === confirmOverlay) closeConfirm(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && pendingItem) closeConfirm(); });

  const GHOST_WALLS = new Set(['South wall', 'West wall']); // transparent in cutaway mode
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const itemRoots = items.map(({ object }) => object);
  let downX = 0, downY = 0;
  renderer.domElement.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return; // ignore orbit drags
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(itemRoots, true);
    let ghostWallRoot = null;
    for (const hit of hits) {
      let root = hit.object;
      while (root && !root.userData.itemName) root = root.parent;
      if (!root || !root.visible) continue; // skip already hidden items
      if (root.userData.itemName === 'Door') { toggleDoor(); return; } // door opens/closes instead of hiding
      // in cutaway mode the ghost walls are see-through: let the click reach items behind them
      if (cutawayOn && GHOST_WALLS.has(root.userData.itemName)) {
        if (!ghostWallRoot) ghostWallRoot = root;
        continue;
      }
      askHide(root);
      return;
    }
    if (ghostWallRoot) askHide(ghostWallRoot); // clicked empty see-through wall
  });

  // spin toggle
  const btnSpin = document.getElementById('btnSpin');
  btnSpin.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    btnSpin.classList.toggle('active', controls.autoRotate);
  });

  // save PNG
  document.getElementById('btnSave').addEventListener('click', () => {
    renderer.render(scene, camera);
    const a = document.createElement('a');
    a.download = 'my-room-3d.png';
    a.href = renderer.domElement.toDataURL('image/png');
    a.click();
  });

  return { setCutaway, toggleDoor, showAllItems };
}
