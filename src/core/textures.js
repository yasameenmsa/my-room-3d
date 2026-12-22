import * as THREE from 'three';

/* ---------- canvas textures ---------- */
export function makeTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function woodTex(base, streak) {
  return makeTex(256, 256, (g,w,h) => {
    g.fillStyle = base; g.fillRect(0,0,w,h);
    for (let i=0;i<70;i++) {
      g.strokeStyle = `rgba(${streak},${0.04 + Math.random()*0.09})`;
      g.lineWidth = 1 + Math.random()*2.5;
      const y = Math.random()*h;
      g.beginPath(); g.moveTo(0,y);
      g.bezierCurveTo(w*0.3, y+3*(Math.random()-0.5), w*0.7, y+3*(Math.random()-0.5), w, y);
      g.stroke();
    }
  });
}

export const lightWood = woodTex('#dcbd92', '150,105,55');
lightWood.wrapS = lightWood.wrapT = THREE.RepeatWrapping;
export const deskWood = woodTex('#c79f66', '125,85,35');
deskWood.wrapS = deskWood.wrapT = THREE.RepeatWrapping;

export const floorTex = makeTex(256, 256, (g,w,h) => {
  // light grey tiles: floral medallion per tile + dark diamond lattice at the
  // corners/junctions + diagonal lines (thegroundfinal.jpg)
  g.fillStyle = '#cdcdc9'; g.fillRect(0,0,w,h);
  let s = 31;
  const rnd = () => { s = (s*48271) % 2147483647; return s/2147483647; };
  for (let i=0;i<700;i++) {
    const v = rnd();
    g.fillStyle = v < 0.5 ? 'rgba(120,120,115,0.12)' : 'rgba(242,242,238,0.16)';
    g.fillRect(rnd()*w, rnd()*h, 2+rnd()*5, 2+rnd()*4);
  }
  const cx = w/2, cy = h/2;
  // diagonal lattice lines in the corners (forms diamonds between tiles when tiled)
  g.strokeStyle = '#9a9a94'; g.lineWidth = 3;
  for (const [x1,y1,x2,y2] of [[0,0,72,72],[w,0,w-72,72],[0,h,72,h-72],[w,h,w-72,h-72]]) {
    g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.stroke();
  }
  // medallion: outer rings, petal dots, dotted centre
  g.strokeStyle = '#77776f'; g.lineWidth = 6;
  g.beginPath(); g.arc(cx,cy,80,0,Math.PI*2); g.stroke();
  g.strokeStyle = '#8a8a84'; g.lineWidth = 3;
  g.beginPath(); g.arc(cx,cy,63,0,Math.PI*2); g.stroke();
  g.fillStyle = '#b9b9b4';
  for (let p=0;p<10;p++) {
    const a = p*Math.PI/5;
    g.beginPath(); g.arc(cx+Math.cos(a)*47, cy+Math.sin(a)*47, 9, 0, Math.PI*2); g.fill();
  }
  g.fillStyle = '#a9a9a3';
  g.beginPath(); g.arc(cx,cy,31,0,Math.PI*2); g.fill();
  g.fillStyle = '#f0f0ea';
  for (let p=0;p<8;p++) {
    const a = p*Math.PI/4;
    g.beginPath(); g.arc(cx+Math.cos(a)*18, cy+Math.sin(a)*18, 3.5, 0, Math.PI*2); g.fill();
  }
  g.fillStyle = '#55554f';
  g.beginPath(); g.arc(cx,cy,7,0,Math.PI*2); g.fill();
  // dark diamonds at corners (join into full diamonds at tile junctions) + edge midpoints
  const diamond = (x,y,sz,col) => {
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(x,y-sz); g.lineTo(x+sz,y); g.lineTo(x,y+sz); g.lineTo(x-sz,y);
    g.closePath(); g.fill();
  };
  for (const [qx,qy] of [[0,0],[w,0],[0,h],[w,h]]) diamond(qx,qy,21,'#4c4c48');
  for (const [qx,qy] of [[w/2,0],[w/2,h],[0,h/2],[w,h/2]]) diamond(qx,qy,12,'#6a6a64');
  g.strokeStyle = '#8f8f89'; g.lineWidth = 5;
  g.strokeRect(2,2,w-4,h-4);
});
floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
floorTex.repeat.set(11, 8);

export const rugTex = makeTex(640, 420, (g,w,h) => {
  g.fillStyle = '#6e4a2f'; g.fillRect(0,0,w,h);
  g.fillStyle = '#a87c4c'; g.fillRect(12,12,w-24,h-24);
  g.fillStyle = '#7c3b2e'; g.fillRect(48,48,w-96,h-96);
  // tan square border
  g.fillStyle = '#c9a35f';
  for (let x=12; x<w-12; x+=36) { g.fillRect(x,18,20,20); g.fillRect(x,h-38,20,20); }
  for (let y=12; y<h-12; y+=36) { g.fillRect(18,y,20,20); g.fillRect(w-38,y,20,20); }
  // leaf sprigs inside the border squares (Theground.jpg)
  g.strokeStyle = '#7c5a34'; g.lineWidth = 2;
  const sprig = (x,y) => {
    g.beginPath();
    g.moveTo(x, y+9); g.lineTo(x, y-8);
    g.moveTo(x, y+2); g.lineTo(x-6, y-4);
    g.moveTo(x, y+2); g.lineTo(x+6, y-4);
    g.stroke();
  };
  for (let x=22; x<w-12; x+=36) { sprig(x,28); sprig(x,h-28); }
  for (let y=22; y<h-12; y+=36) { sprig(28,y); sprig(w-28,y); }
  g.strokeStyle = '#e3c496'; g.lineWidth = 3;
  g.strokeRect(48,48,w-96,h-96);
  // big centre flower cluster + two crescent flowers (Theground.jpg)
  const flowerAt = (x,y,r,petal,core,leaf) => {
    g.fillStyle = leaf;
    for (const a of [0.4, 2.2, 3.6, 5.3]) {
      g.beginPath();
      g.ellipse(x+Math.cos(a)*r*1.3, y+Math.sin(a)*r*1.3, r*0.62, r*0.3, a, 0, Math.PI*2);
      g.fill();
    }
    g.fillStyle = petal;
    for (let p=0;p<8;p++) {
      const a = p*Math.PI/4 + 0.2;
      g.beginPath();
      g.ellipse(x+Math.cos(a)*r*0.72, y+Math.sin(a)*r*0.72, r*0.55, r*0.3, a, 0, Math.PI*2);
      g.fill();
    }
    g.fillStyle = core;
    g.beginPath(); g.arc(x,y,r*0.3,0,Math.PI*2); g.fill();
    g.fillStyle = '#5a3a26';
    g.beginPath(); g.arc(x,y,r*0.14,0,Math.PI*2); g.fill();
  };
  const crescentFlower = (x,y,r,petal,core,a0,a1) => {
    g.strokeStyle = '#e3c496'; g.lineWidth = 9;
    g.beginPath(); g.arc(x,y,r,a0,a1); g.stroke();
    g.strokeStyle = '#c9a35f'; g.lineWidth = 4;
    g.beginPath(); g.arc(x,y,r*0.82,a0+0.15,a1-0.15); g.stroke();
    flowerAt(x, y, r*0.4, petal, core, 'rgba(201,163,95,0)');
  };
  flowerAt(w/2+30, h/2-6, 46, '#c9a35f', '#8a5a34', '#b39b6b');
  crescentFlower(150, 118, 68, '#dcbf8f', '#a87c4c', Math.PI*0.95, Math.PI*1.95);
  crescentFlower(472, 112, 62, '#6e4530', '#4a2e1e', -0.5, Math.PI*0.95);
  crescentFlower(185, 298, 92, '#6e4530', '#4a2e1e', Math.PI*0.9, Math.PI*1.9);
  crescentFlower(492, 302, 78, '#dcbf8f', '#a87c4c', -0.8, Math.PI*0.8);
});

export function curtainTex(base) {
  const t = makeTex(256, 256, (g,w,h) => {
    g.fillStyle = base; g.fillRect(0,0,w,h);
    for (let x=0; x<w; x+=32) {
      const gr = g.createLinearGradient(x,0,x+32,0);
      gr.addColorStop(0,'rgba(0,0,0,0.20)'); gr.addColorStop(0.45,'rgba(255,255,255,0.10)');
      gr.addColorStop(0.75,'rgba(0,0,0,0.14)'); gr.addColorStop(1,'rgba(0,0,0,0.20)');
      g.fillStyle = gr; g.fillRect(x,0,32,h);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
export const pinkCurtainTex = curtainTex('#d78ba4');
export const maroonCurtainTex = curtainTex('#63313f');

export const floralTex = makeTex(512, 512, (g,w,h) => {
  // satin curtain: two vertical tulip-bouquet columns + gold scalloped border
  // band near the bottom (close-up photo) — drawn squat, the plane stretches it vertically
  g.fillStyle = '#ece3cd'; g.fillRect(0,0,w,h);
  g.fillStyle = 'rgba(160,140,100,0.06)';
  for (let y=0;y<h;y+=7) g.fillRect(0,y,w,2);
  const bouquet = (cx) => {
    g.strokeStyle = '#5d7040'; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx, 470); g.lineTo(cx, 60); g.stroke();
    const leafCols = ['#5d7040','#718557','#4f6238'];
    for (let i=0;i<7;i++) {
      const y = 92 + i*52, dir = i%2 ? 1 : -1;
      g.fillStyle = leafCols[i%3];
      g.beginPath(); g.ellipse(cx+dir*38, y, 42, 18, dir*0.7, 0, Math.PI*2); g.fill();
      g.strokeStyle = 'rgba(40,55,30,0.5)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(cx+dir*10, y); g.lineTo(cx+dir*68, y-dir*22); g.stroke();
    }
    const tulips = [[cx-14,122,'#c9863f'],[cx+16,207,'#8a4a62'],[cx-10,292,'#b57a4a'],[cx+14,377,'#a86a94'],[cx-6,452,'#c98a4b']];
    for (const [x,y,c] of tulips) {
      g.fillStyle = c;
      g.beginPath(); g.ellipse(x, y, 26, 34, 0, 0, Math.PI*2); g.fill();
      g.strokeStyle = 'rgba(90,50,30,0.45)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(x-11, y-24); g.quadraticCurveTo(x-13, y, x-9, y+22); g.stroke();
      g.beginPath(); g.moveTo(x+11, y-24); g.quadraticCurveTo(x+13, y, x+9, y+22); g.stroke();
      g.fillStyle = 'rgba(255,250,235,0.4)';
      g.beginPath(); g.ellipse(x-7, y-8, 6, 15, -0.25, 0, Math.PI*2); g.fill();
    }
    for (const [x,y] of [[cx-52,162],[cx+56,252],[cx-58,332],[cx+52,422]]) {
      g.fillStyle = '#d9a83c';
      for (let p=0;p<5;p++) {
        const a = p*Math.PI*2/5;
        g.beginPath(); g.arc(x+Math.cos(a)*9, y+Math.sin(a)*9, 6, 0, Math.PI*2); g.fill();
      }
      g.fillStyle = '#8a5a20';
      g.beginPath(); g.arc(x,y,4,0,Math.PI*2); g.fill();
    }
  };
  bouquet(128); bouquet(384);
  // gold scalloped border band + stripes near the hem
  g.strokeStyle = '#b89a68'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(0,388); g.lineTo(w,388); g.stroke();
  for (let x=0;x<w;x+=64) {
    g.beginPath(); g.moveTo(x,432); g.quadraticCurveTo(x+32,382,x+64,432); g.stroke();
  }
  g.beginPath(); g.moveTo(0,432); g.lineTo(w,432); g.stroke();
  g.fillStyle = '#b89a68';
  for (let x=16;x<w;x+=32) { g.beginPath(); g.arc(x,408,3,0,Math.PI*2); g.fill(); }
  g.fillStyle = 'rgba(184,154,104,0.25)';
  g.fillRect(0,452,w,10); g.fillRect(0,486,w,6);
});
floralTex.wrapS = floralTex.wrapT = THREE.RepeatWrapping;
floralTex.repeat.set(1, 1);

// perforated white uprights for the floral wardrobe frame
export const postTex = makeTex(64, 256, (g,w,h) => {
  g.fillStyle = '#f0eee8'; g.fillRect(0,0,w,h);
  g.fillStyle = '#8a8a84';
  for (let y=10;y<h;y+=26) g.fillRect(w/2-4, y, 8, 13);
});
postTex.wrapS = postTex.wrapT = THREE.RepeatWrapping;
postTex.repeat.set(1, 3);

export const plaidTex = makeTex(256, 256, (g,w,h) => {
  g.fillStyle = '#9a8468'; g.fillRect(0,0,w,h);
  g.fillStyle = 'rgba(232,222,202,0.42)';
  for (let y=0;y<h;y+=42) g.fillRect(0,y,w,14);
  for (let x=0;x<w;x+=58) g.fillRect(x,0,10,h);
  g.fillStyle = 'rgba(90,70,50,0.3)';
  for (let y=21;y<h;y+=42) g.fillRect(0,y,w,5);
});
plaidTex.wrapS = plaidTex.wrapT = THREE.RepeatWrapping;

// woven checker fabric for the desk chair (chairfrom* photos)
export function weaveTex(c1, c2, ln) {
  return makeTex(128, 128, (g,w,h) => {
    g.fillStyle = c1; g.fillRect(0,0,w,h);
    g.fillStyle = c2;
    const s = 16;
    for (let y=0;y<h;y+=s) for (let x=0;x<w;x+=s) if ((((x+y)/s)|0) % 2 === 0) g.fillRect(x,y,s,s);
    g.strokeStyle = ln; g.lineWidth = 1.5;
    for (let i=0;i<=w;i+=s) {
      g.beginPath(); g.moveTo(i,0); g.lineTo(i,h); g.stroke();
      g.beginPath(); g.moveTo(0,i); g.lineTo(w,i); g.stroke();
    }
  });
}
export const weaveCream = weaveTex('#ddd2ba', '#cfc2a4', '#b3a284');
weaveCream.wrapS = weaveCream.wrapT = THREE.RepeatWrapping; weaveCream.repeat.set(2,2);
export const weaveBrown = weaveTex('#7a6a5c', '#67584c', '#54463c');
weaveBrown.wrapS = weaveBrown.wrapT = THREE.RepeatWrapping; weaveBrown.repeat.set(2,2);

export const bedTex = makeTex(1024, 512, (g,w,h) => {
  // floral bedspread from the photos: light-pink ground with big teal/yellow
  // flowers at both ends, magenta centre band with dots, white dashed borders
  g.fillStyle = '#f2a6c3'; g.fillRect(0,0,w,h);
  let s = 19;
  const rnd = () => { s = (s*16807) % 2147483647; return s/2147483647; };

  const bigFlower = (x,y,r) => {
    for (let p=0;p<12;p++) {
      const a = p*Math.PI/6;
      g.fillStyle = p%2 ? '#4fb4d4' : '#2f93bd';
      g.beginPath();
      g.ellipse(x+Math.cos(a)*r*0.62, y+Math.sin(a)*r*0.62, r*0.5, r*0.25, a, 0, Math.PI*2);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 2; g.stroke();
    }
    g.fillStyle = '#f4c93f'; g.beginPath(); g.arc(x,y,r*0.42,0,Math.PI*2); g.fill();
    g.fillStyle = '#f0a63a'; g.beginPath(); g.arc(x,y,r*0.3,0,Math.PI*2); g.fill();
    g.fillStyle = '#5a3a2a'; g.beginPath(); g.arc(x,y,r*0.19,0,Math.PI*2); g.fill();
    g.fillStyle = '#ffffff';
    for (let p=0;p<7;p++) {
      const a = p*Math.PI*2/7;
      g.beginPath(); g.arc(x+Math.cos(a)*r*0.12, y+Math.sin(a)*r*0.12, r*0.035, 0, Math.PI*2); g.fill();
    }
  };
  const yellowFlower = (x,y,r) => {
    for (let p=0;p<10;p++) {
      const a = p*Math.PI/5;
      g.fillStyle = '#f4c93f';
      g.beginPath();
      g.ellipse(x+Math.cos(a)*r*0.62, y+Math.sin(a)*r*0.62, r*0.46, r*0.24, a, 0, Math.PI*2);
      g.fill();
    }
    g.fillStyle = '#f0a63a'; g.beginPath(); g.arc(x,y,r*0.36,0,Math.PI*2); g.fill();
    g.fillStyle = '#5a3a2a'; g.beginPath(); g.arc(x,y,r*0.18,0,Math.PI*2); g.fill();
    g.fillStyle = '#ffffff';
    for (let p=0;p<6;p++) {
      const a = p*Math.PI/3;
      g.beginPath(); g.arc(x+Math.cos(a)*r*0.1, y+Math.sin(a)*r*0.1, r*0.03, 0, Math.PI*2); g.fill();
    }
  };
  const smallFlower = (x,y,r,c) => {
    g.fillStyle = c;
    for (let p=0;p<8;p++) {
      const a = p*Math.PI/4;
      g.beginPath(); g.arc(x+Math.cos(a)*r*0.8, y+Math.sin(a)*r*0.8, r*0.52, 0, Math.PI*2); g.fill();
    }
    g.fillStyle = '#f4c93f'; g.beginPath(); g.arc(x,y,r*0.4,0,Math.PI*2); g.fill();
    g.fillStyle = '#5a3a2a'; g.beginPath(); g.arc(x,y,r*0.16,0,Math.PI*2); g.fill();
  };

  // light-pink floral zones: west end x 0..0.33W, east end x 0.64W..W
  const zones = [[0, 0.33*w], [0.64*w, w]];
  for (const [x0,x1] of zones) {
    const cxz = (x0+x1)/2;
    bigFlower(cxz-60, 110, 92);
    bigFlower(cxz+75, 300, 86);
    bigFlower(cxz-55, 440, 80);
    yellowFlower(cxz+65, 90, 54);
    yellowFlower(cxz-80, 260, 50);
    yellowFlower(cxz+70, 470, 48);
    smallFlower(cxz+5, 210, 26, '#e46a9a');
    smallFlower(cxz-8, 380, 24, '#7fc9d9');
    smallFlower(cxz+85, 200, 22, '#f4c93f');
    smallFlower(cxz-90, 355, 22, '#c95a8a');
  }
  // scattered dots / tiny hearts on the light pink
  const dots = ['#ffffff','#f4c93f','#4fb4d4','#e46a9a','#f0a63a','#2f93bd'];
  for (let i=0;i<110;i++) {
    const x = rnd()*w, y = rnd()*h;
    if (x > 0.32*w && x < 0.65*w) continue;
    g.fillStyle = dots[i%dots.length];
    g.beginPath(); g.arc(x, y, 3+rnd()*6, 0, Math.PI*2); g.fill();
  }

  // magenta centre band
  const bx0 = 0.33*w, bx1 = 0.64*w;
  g.fillStyle = '#c7277f'; g.fillRect(bx0, 0, bx1-bx0, h);
  // soft lighter streaks in the band
  g.fillStyle = 'rgba(255,180,215,0.10)';
  for (let i=0;i<14;i++) g.fillRect(bx0+10+rnd()*(bx1-bx0-40), rnd()*h, 12+rnd()*22, 30+rnd()*80);
  // dots on the magenta band
  const bdots = ['#f4c93f','#4fb4d4','#ffffff','#f0a63a','#2f93bd','#f29ac0','#ffd94d'];
  for (let i=0;i<80;i++) {
    const x = bx0+14+rnd()*(bx1-bx0-28), y = rnd()*h;
    g.fillStyle = bdots[i%bdots.length];
    g.beginPath(); g.arc(x, y, 3+rnd()*6, 0, Math.PI*2); g.fill();
  }
  // a few small hearts on the band
  const heart = (x,y,r,c) => {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(x, y+r);
    g.bezierCurveTo(x-r*1.6, y-r*0.2, x-r*0.6, y-r*1.4, x, y-r*0.5);
    g.bezierCurveTo(x+r*0.6, y-r*1.4, x+r*1.6, y-r*0.2, x, y+r);
    g.fill();
  };
  for (let i=0;i<8;i++) heart(bx0+30+rnd()*(bx1-bx0-60), 30+rnd()*(h-60), 12+rnd()*6, i%2 ? '#a81d6a' : '#e0539a');

  // white dashed border lines either side of the band
  g.strokeStyle = '#f8eef2'; g.lineWidth = 11; g.setLineDash([20,15]);
  for (const bx of [bx0, bx1]) {
    g.beginPath(); g.moveTo(bx, 0); g.lineTo(bx, h); g.stroke();
  }
  g.setLineDash([]);
});
bedTex.wrapS = bedTex.wrapT = THREE.RepeatWrapping;
bedTex.repeat.set(1,1);

// pillow logo print: swoosh + NIKE text on transparent ground (photo #10)
export const logoTex = makeTex(256, 144, (g,w,h) => {
  g.clearRect(0,0,w,h);
  g.strokeStyle = '#23232b'; g.lineWidth = 13; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(28, 60);
  g.quadraticCurveTo(118, 106, 226, 32);
  g.stroke();
  g.fillStyle = '#23232b';
  g.font = 'bold 40px Arial, sans-serif';
  g.textAlign = 'center';
  g.fillText('NIKE', w/2, 128);
});

export const greyDoorTex = makeTex(256, 256, (g,w,h) => {
  g.fillStyle = '#c6beb2'; g.fillRect(0,0,w,h);
  const tones = ['#bcb3a6','#d0c8bc','#b5ac9e','#cbc3b6','#beb5a8'];
  let s = 13;
  const rnd = () => { s = (s*48271) % 2147483647; return s/2147483647; };
  for (let y=0;y<h;y+=18) {
    let x = 0;
    while (x < w) { const bw = 26+rnd()*40; g.fillStyle = tones[Math.floor(rnd()*tones.length)]; g.fillRect(x,y,bw,16); x += bw+2; }
  }
});
greyDoorTex.wrapS = greyDoorTex.wrapT = THREE.RepeatWrapping;

export const screenTex = makeTex(256, 160, (g,w,h) => {
  // Windows-style desktop: blue wallpaper, icons down the left, open window (thefirstwall photos)
  const grad = g.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,'#4a8fd9'); grad.addColorStop(1,'#1d4e89');
  g.fillStyle = grad; g.fillRect(0,0,w,h);
  const iconCols = ['#ffffff','#ffd94d','#7fd4d9','#ffb3d1','#a8d88a','#ffffff'];
  for (let i=0;i<6;i++) {
    g.fillStyle = iconCols[i];
    g.fillRect(8, 10 + i*22, 11, 11);
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.fillRect(8, 23 + i*22, 18, 3);
  }
  g.fillStyle = '#f2f2f2'; g.fillRect(44, 26, 168, 92);
  g.strokeStyle = '#9db8d2'; g.lineWidth = 2; g.strokeRect(44, 26, 168, 92);
  g.fillStyle = '#d7e3ef'; g.fillRect(44, 26, 168, 14);
  g.fillStyle = '#3a5a7a';
  for (let r=0;r<4;r++) g.fillRect(56, 52 + r*15, 90 + ((r*37)%50), 6);
  g.fillStyle = 'rgba(10,20,40,0.85)'; g.fillRect(0, h-12, w, 12);
});
