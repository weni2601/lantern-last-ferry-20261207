// Inside the boathouse: lamp-oil workbench, shelves of jars, a mended
// net, hanging lanterns and Captain the cat, supervising asleep.
window.LF = window.LF || {};

LF.boathouseHotspots = function (game) {
  const f = game.flags;
  return [
    { id: 'boathouse-exit', x: 36, y: 286, w: 120, h: 280, walkX: 170, tag: 'Harbour door',
      verb: () => 'Step back out to the harbour' },
    { id: 'jars', x: 252, y: 210, w: 300, h: 190, walkX: 400, tag: 'Pantry shelves',
      verb: () => 'Look at the pantry shelves' },
    { id: 'workbench', x: 610, y: 368, w: 330, h: 196, walkX: 760, tag: 'Workbench',
      verb: () => (LF.hasItem(game, 'oil') && !f.lanternFilled
        ? 'Fill the lantern with lamp oil'
        : 'Look at the lantern workbench') },
    { id: 'net', x: 986, y: 216, w: 220, h: 250, walkX: 1040, tag: 'Fishing net',
      verb: () => 'Touch the mended fishing net' },
    { id: 'cat', x: 430, y: 478, w: 150, h: 92, walkX: 520, tag: 'Captain the cat',
      verb: () => 'Pet Captain, the boathouse cat' },
  ];
};

LF.paintBoathouse = function (ctx, game) {
  const t = game.t;
  const f = game.flags;
  // wooden walls, warm lamplight
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#5d4630');
  wall.addColorStop(1, '#3d2c1e');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 560);
  ctx.strokeStyle = 'rgba(30,20,12,.5)';
  ctx.lineWidth = 3;
  for (let x = 40; x < 1280; x += 92) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x - 26, 560);
    ctx.stroke();
  }
  ctx.fillStyle = '#2e2015';
  ctx.fillRect(0, 0, 1280, 54);
  ctx.fillRect(0, 96, 1280, 20);
  // round window with the dusk outside
  const win = ctx.createRadialGradient(1120, 140, 8, 1120, 140, 78);
  win.addColorStop(0, '#f6b45c');
  win.addColorStop(0.6, '#b5524a');
  win.addColorStop(1, '#4a3a6e');
  ctx.fillStyle = win;
  ctx.beginPath();
  ctx.arc(1120, 140, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e2015';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(1046, 140);
  ctx.lineTo(1194, 140);
  ctx.moveTo(1120, 66);
  ctx.lineTo(1120, 214);
  ctx.stroke();
  // floorboards
  const floor = ctx.createLinearGradient(0, 540, 0, 636);
  floor.addColorStop(0, '#7a5a34');
  floor.addColorStop(1, '#4a3520');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 540, 1280, 96);
  ctx.strokeStyle = 'rgba(30,20,12,.6)';
  ctx.lineWidth = 2;
  for (let x = -40; x < 1320; x += 104) {
    ctx.beginPath();
    ctx.moveTo(x, 636);
    ctx.lineTo(x + 90, 540);
    ctx.stroke();
  }
  // harbour door with dusk light in its window
  ctx.fillStyle = '#6e4a26';
  LF.roundedRect(ctx, 52, 300, 92, 262, 10);
  ctx.fill();
  ctx.strokeStyle = '#2e2015';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = '#f6b45c';
  LF.roundedRect(ctx, 70, 326, 56, 66, 8);
  ctx.fill();
  ctx.strokeRect(70, 326, 56, 66);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(128, 448, 7, 0, Math.PI * 2);
  ctx.fill();
  // pantry shelves with jars and tins
  [268, 352].forEach((shelfY) => {
    ctx.fillStyle = '#3d2c1e';
    ctx.fillRect(252, shelfY, 312, 14);
  });
  const jarCols = ['#b5524a', '#7fae4c', '#d9a441', '#7a9cc4', '#c96f8e', '#e07a4a'];
  jarCols.forEach((col, i) => {
    const x = 282 + i * 46;
    ctx.fillStyle = col;
    LF.roundedRect(ctx, x, 214, 34, 54, 8);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fillRect(x + 6, 222, 7, 38);
    ctx.fillStyle = '#3d2c1e';
    ctx.fillRect(x + 4, 206, 26, 10);
  });
  jarCols.slice().reverse().forEach((col, i) => {
    const x = 290 + i * 44;
    ctx.fillStyle = col;
    LF.roundedRect(ctx, x, 306, 30, 46, 7);
    ctx.fill();
    ctx.fillStyle = '#3d2c1e';
    ctx.fillRect(x + 3, 299, 24, 9);
  });
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 600 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('pickles · dried fish · biscuits (do not open)', 408, 392);
  // hanging lanterns
  [330, 700, 1010].forEach((x, i) => {
    ctx.strokeStyle = '#2e2015';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, 54);
    ctx.lineTo(x, 118 + i * 14);
    ctx.stroke();
    LF.drawLantern(ctx, x, 150 + i * 14, 1.05, true, t + i);
  });
  // workbench with oil bottles, tools and the ferry log
  ctx.save();
  ctx.translate(775, 560);
  ctx.fillStyle = '#4a3520';
  ctx.fillRect(-168, -96, 336, 22);
  ctx.fillRect(-150, -74, 22, 74);
  ctx.fillRect(128, -74, 22, 74);
  ctx.fillRect(-150, -34, 300, 12);
  ctx.fillStyle = '#6e4a26';
  ctx.fillRect(-168, -104, 336, 10);
  // big oil drum
  ctx.fillStyle = '#31556e';
  LF.roundedRect(ctx, 96, -186, 62, 84, 10);
  ctx.fill();
  ctx.fillStyle = '#223d52';
  ctx.fillRect(96, -160, 62, 8);
  ctx.fillRect(96, -128, 62, 8);
  ctx.fillStyle = '#ffe9c4';
  ctx.font = '700 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', 127, -136);
  // small bottles and a funnel
  [-128, -92, -56].forEach((x, i) => {
    LF.drawItemIcon(ctx, 'oil', x, -128, game);
    if (i === 1) LF.sparkle(ctx, x + 20, -152, 9, t, 1.1);
  });
  ctx.fillStyle = '#9fb4c4';
  ctx.beginPath();
  ctx.moveTo(-16, -168);
  ctx.lineTo(34, -168);
  ctx.lineTo(14, -128);
  ctx.lineTo(4, -128);
  ctx.closePath();
  ctx.fill();
  // open ferry log book
  ctx.fillStyle = '#f3ead8';
  LF.roundedRect(ctx, -150, -58, 92, 34, 4);
  ctx.fill();
  ctx.strokeStyle = '#8a6a3b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-104, -58);
  ctx.lineTo(-104, -24);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,70,50,.7)';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-142, -48 + i * 8);
    ctx.lineTo(-112, -48 + i * 8);
    ctx.moveTo(-96, -48 + i * 8);
    ctx.lineTo(-66, -48 + i * 8);
    ctx.stroke();
  }
  ctx.restore();
  if (LF.hasItem(game, 'oil') && !f.lanternFilled) {
    LF.sparkle(ctx, 775, 392, 15, t, 0.2);
  }
  // mended fishing net with floats
  ctx.save();
  ctx.translate(1096, 340);
  ctx.strokeStyle = 'rgba(220,210,180,.75)';
  ctx.lineWidth = 2;
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 22, -118);
    ctx.quadraticCurveTo(i * 26, 0, i * 20, 118);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-118, i * 23);
    ctx.quadraticCurveTo(0, i * 27, 118, i * 23);
    ctx.stroke();
  }
  for (let i = -4; i <= 4; i++) {
    ctx.fillStyle = i % 2 ? '#e07a4a' : '#f3ead8';
    ctx.beginPath();
    ctx.arc(i * 26, -124, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // coiled rope and crates
  ctx.strokeStyle = '#b07a3e';
  ctx.lineWidth = 9;
  [0, 1, 2].forEach((i) => {
    ctx.beginPath();
    ctx.ellipse(1200, 556 - i * 13, 46 - i * 7, 15, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.fillStyle = '#6e4a26';
  ctx.fillRect(180, 486, 76, 66);
  ctx.strokeStyle = '#3d2c1e';
  ctx.lineWidth = 3;
  ctx.strokeRect(180, 486, 76, 66);
  ctx.beginPath();
  ctx.moveTo(180, 486);
  ctx.lineTo(256, 552);
  ctx.moveTo(256, 486);
  ctx.lineTo(180, 552);
  ctx.stroke();
  // Captain the cat, asleep on a cushion
  ctx.save();
  ctx.translate(505, 540);
  ctx.fillStyle = '#7a4a72';
  ctx.beginPath();
  ctx.ellipse(0, 6, 74, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  const breathe = Math.sin(t * 1.8) * 2;
  ctx.fillStyle = '#e8913a';
  ctx.beginPath();
  ctx.ellipse(0, -8 + breathe * 0.3, 52, 24 + breathe, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(44, -18, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(30, -34);
  ctx.lineTo(34, -50);
  ctx.lineTo(44, -36);
  ctx.moveTo(48, -36);
  ctx.lineTo(58, -50);
  ctx.lineTo(60, -32);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#c46a22';
  ctx.lineWidth = 4;
  [-24, -4, 16].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x, -30);
    ctx.quadraticCurveTo(x + 6, -14, x, 2);
    ctx.stroke();
  });
  ctx.strokeStyle = '#e8913a';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-48, -6);
  ctx.quadraticCurveTo(-76, -16, -70, -38 + Math.sin(t * 1.3) * 5);
  ctx.stroke();
  ctx.strokeStyle = '#7c3a10';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(50, -18, 5, 0.1 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,233,196,.85)';
  ctx.font = 'italic 700 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('z', 72, -44 + Math.sin(t * 1.8) * 3);
  ctx.font = 'italic 700 15px Georgia, serif';
  ctx.fillText('z', 88, -62 + Math.sin(t * 1.8 + 1) * 3);
  ctx.restore();
  LF.fireflies(ctx, t, 8, 180, 500);
};
