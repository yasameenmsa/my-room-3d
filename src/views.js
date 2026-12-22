import * as THREE from 'three';

/* ---------- camera presets + tween ---------- */
export const views = {
  overview:  { pos:[2.0, 5.6, 7.8],   tgt:[0, 0.5, -0.4] },
  desk:      { pos:[-1.8, 1.9, 0.2],  tgt:[0.04, 1.05, -1.7] },
  wardrobes: { pos:[0.0, 1.9, 0.2],   tgt:[2.25, 1.1, -0.2] },
  bed:       { pos:[0.9, 1.9, -0.9],  tgt:[-0.6, 0.9, 1.7] },
  door:      { pos:[-0.6, 1.65, 0.3], tgt:[-2.05, 1.1, -1.95] },
};

export function createNavigator({ camera, controls, onView }) {
  let tween = null;

  function goToView(name) {
    const v = views[name]; if (!v) return;
    if (onView) onView(name);
    tween = {
      start: performance.now(), dur: 1150,
      fromPos: camera.position.clone(), toPos: new THREE.Vector3(...v.pos),
      fromTgt: controls.target.clone(), toTgt: new THREE.Vector3(...v.tgt),
    };
    document.querySelectorAll('#controls button[data-view]').forEach(b =>
      b.classList.toggle('active', b.dataset.view === name));
  }

  controls.addEventListener('start', () => { tween = null; });

  function easeInOut(t) { return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2; }

  function update() {
    if (tween) {
      const elapsed = performance.now() - tween.start;
      const k = easeInOut(Math.min(elapsed / tween.dur, 1));
      camera.position.lerpVectors(tween.fromPos, tween.toPos, k);
      controls.target.lerpVectors(tween.fromTgt, tween.toTgt, k);
      if (elapsed >= tween.dur) tween = null;
    }
  }

  return { goToView, update };
}
