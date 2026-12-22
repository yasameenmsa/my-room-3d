import { M, mat } from '../core/materials.js';
import { wardrobe } from '../core/wardrobeBuilder.js';

/* ---------- dark wardrobe (WALL 2, east wall, south end) ---------- */
export function buildDarkWardrobe(room) {
  const darkWardrobe = wardrobe(1.15, 2.14, 0.62, M.darkWood, mat(0x332222,0.35), 2, 'gold');
  darkWardrobe.position.set(2.23, 0, 1.26);
  darkWardrobe.rotation.y = -Math.PI/2; // front faces west into the room
  room.add(darkWardrobe);
  return darkWardrobe;
}
