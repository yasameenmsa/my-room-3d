# My Room — Minimalist 3D

`index.html` is the page shell (CSS + UI + importmap) and loads `src/main.js`.
`src/main.js` imports and calls one builder file per item.

## Structure

```
index.html                 page shell, styles, importmap, <script src="./src/main.js">
src/
  main.js                  assembles the room: calls every item builder
  labels.js                3D labels
  views.js                 camera presets + tween
  ui.js                    buttons: views, labels, cutaway walls, spin, save PNG
  core/
    constants.js           room dimensions (RW, RD, WH, WT)
    renderer.js            renderer, scene, camera, controls, lights
    textures.js            all canvas textures (floor, rug, curtains, bed, door, screen…)
    materials.js           mat() helper + shared material set M
    helpers.js             box(), cyl(), wavyCurtain()
    wardrobeBuilder.js     shared wardrobe body builder
  items/
    floor.js               floor slab + tiled floor
    walls.js               walls, skirting, doorway/window openings
    ceiling.js             ceiling + fluorescent tube light
    rug.js                 centre rug
    window.js              window + pink/maroon curtains
    desk.js                desk + monitor + laptop + woven chair
    tv.js                  TV cabinet + TV
    sideMirror.js          dark-framed mirror on the north wall
    wallCabinet.js         white wall cabinet (east wall)
    lightWardrobe.js       light 4-door wardrobe
    darkWardrobe.js        dark wardrobe
    floralWardrobe.js      floral-curtain wardrobe
    bed.js                 single bed (91 × 200 cm) + small screen cabinet
    bookNiche.js           book niche above the bed
    whiteboard.js          whiteboard
    heartMirror.js         heart mirror
    strawHat.js            straw hat with pink cap
    door.js                grey patterned entrance door
    tallMirror.js          tall mirror on the west wall
```

## Run

```bash
python3 -m http.server 8765 --directory /home/yasmeen/Downloads/my-room-3d
# open http://localhost:8765/index.html
```

ES modules need HTTP (not `file://`); Three.js 0.160 loads from unpkg via the importmap.
