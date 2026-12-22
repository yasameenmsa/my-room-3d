import * as THREE from 'three';

/* ---------- labels (anchored to 3D points, projected to screen) ---------- */
const labelDefs = [
  ['Window + curtains',    new THREE.Vector3(-0.06, 2.5, -1.7),  ['Window']],
  ['Desk + chair',         new THREE.Vector3(-0.16, 1.1, -1.3),  ['Desk']],
  ['TV + cabinet',         new THREE.Vector3(1.5, 1.85, -1.7),   ['TV']],
  ['Wall cabinet',         new THREE.Vector3(2.37, 2.6, -1.45),  ['Wall cabinet']],
  ['Light 4-door wardrobe',new THREE.Vector3(2.15, 2.4, -0.1),   ['Light wardrobe']],
  ['Dark wardrobe',        new THREE.Vector3(2.15, 2.4, 1.26),   ['Dark wardrobe']],
  ['Bed (91 × 200 cm)',    new THREE.Vector3(-0.45, 1.15, 1.47), ['Bed']],
  ['Book niche',           new THREE.Vector3(-0.3, 2.25, 1.85),  ['Book niche']],
  ['Door + tall mirror',   new THREE.Vector3(-2.3, 2.3, -1.05),  ['Door', 'Tall mirror']],
  ['Floral wardrobe',      new THREE.Vector3(-2.25, 2.5, 0.85),  ['Floral wardrobe']],
];

export function createLabels({ camera, southDecor, itemsByName = {} }) {
  const labelsWrap = document.getElementById('labels');
  const labelEls = labelDefs.map(([text]) => {
    const el = document.createElement('div');
    el.className = 'label3d'; el.textContent = text;
    labelsWrap.appendChild(el);
    return el;
  });
  let labelsOn = true;
  const _v = new THREE.Vector3();

  function updateLabels() {
    labelDefs.forEach(([text, anchor, itemNames], i) => {
      const el = labelEls[i];
      if (!labelsOn) { el.style.display = 'none'; return; }
      if (text === 'Book niche' && !southDecor.visible) { el.style.display = 'none'; return; } // hidden in cutaway
      // hide the label when all its items are hidden by the user
      if (itemNames && !itemNames.some(n => { const o = itemsByName[n]; return !o || o.visible; })) {
        el.style.display = 'none'; return;
      }
      _v.copy(anchor).project(camera);
      if (_v.z > 1 || _v.z < -1) { el.style.display = 'none'; return; }
      el.style.display = 'block';
      el.style.left = ((_v.x*0.5+0.5) * innerWidth) + 'px';
      el.style.top  = ((-_v.y*0.5+0.5) * innerHeight) + 'px';
    });
  }

  function toggle() {
    labelsOn = !labelsOn;
    return labelsOn;
  }

  return { updateLabels, toggle };
}
