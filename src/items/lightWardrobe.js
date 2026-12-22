import { M } from '../core/materials.js';
import { wardrobe } from '../core/wardrobeBuilder.js';

/* ---------- light four-door wardrobe (WALL 2, east wall, middle) ---------- */
export function buildLightWardrobe(room) {
  const lightWardrobe = wardrobe(1.5, 2.14, 0.62, M.lightWood, M.lightWoodPlain, 4, 'bar');
  lightWardrobe.position.set(2.23, 0, -0.1);
  lightWardrobe.rotation.y = -Math.PI/2; // front faces west into the room
  room.add(lightWardrobe);
  return lightWardrobe;
}
