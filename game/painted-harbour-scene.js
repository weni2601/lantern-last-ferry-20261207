// The painted harbour at dusk: gradient sky, moored ferry, ticket kiosk,
// tide bell, crab piling, and the three people of the last ferry story.
window.LF = window.LF || {};

LF.drawSari = function (ctx, x, groundY, face, walkPhase, moving) {
  const bob = moving ? Math.abs(Math.sin(walkPhase)) * 5 : Math.sin(walkPhase * 0.4) * 1.5;
  const swing = moving ? Math.sin(walkPhase) * 16 : 0;
  ctx.save();
  ctx.translate(x, groundY - bob);
  ctx.scale(face, 1);
  ctx.fillStyle = 'rgba(10,14,30,.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 4, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // legs and shoes
  ctx.strokeStyle = '#33415e';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-4, -52);
  ctx.lineTo(-6 + swing, -4);
  ctx.moveTo(6, -52);
  ctx.lineTo(8 - swing, -4);
  ctx.stroke();
  ctx.fillStyle = '#f3ead8';
  ctx.beginPath();
  ctx.ellipse(-4 + swing, -2, 11, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(10 - swing, -2, 11, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // mustard coat
  const coat = ctx.createLinearGradient(0, -128, 0, -44);
  coat.addColorStop(0, '#e8a83e');
  coat.addColorStop(1, '#c97e22');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-21, -44);
  ctx.quadraticCurveTo(-26, -104, -14, -126);
  ctx.lineTo(16, -126);
  ctx.quadraticCurveTo(27, -100, 22, -44);
  ctx.quadraticCurveTo(0, -36, -21, -44);
  ctx.fill();
  ctx.fillStyle = '#8a5a1e';
  ctx.fillRect(-20, -66, 42, 7);
  // arm reaching forward, holding nothing (lantern lives in inventory)
  ctx.strokeStyle = '#c97e22';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(14, -116);
  ctx.quadraticCurveTo(34, -96, 30 + swing * 0.4, -70);
  ctx.stroke();
  ctx.strokeStyle = '#a86a1e';
  ctx.beginPath();
  ctx.moveTo(-15, -116);
  ctx.quadraticCurveTo(-30, -94, -24 - swing * 0.4, -72);
  ctx.stroke();
  ctx.fillStyle = '#c98a5e';
  ctx.beginPath();
  ctx.arc(30 + swing * 0.4, -68, 7, 0, Math.PI * 2);
  ctx.arc(-24 - swing * 0.4, -70, 7, 0, Math.PI * 2);
  ctx.fill();
  // teal headscarf behind, face in front
  ctx.fillStyle = '#1f7a72';
  ctx.beginPath();
  ctx.arc(-3, -140, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-24, -132);
  ctx.quadraticCurveTo(-26, -104, -12, -100);
  ctx.lineTo(2, -100);
  ctx.quadraticCurveTo(-8, -118, -10, -134);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d99a68';
  ctx.beginPath();
  ctx.arc(4, -141, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a9d8f';
  ctx.beginPath();
  ctx.ellipse(0, -158, 20, 9, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.arc(9, -142, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a4a2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(10, -134, 5, 0.15 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();
  ctx.restore();
};

LF.drawFerryman = function (ctx, x, groundY, t) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.fillStyle = 'rgba(10,14,30,.35)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 36, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3d3a4a';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -54);
  ctx.lineTo(-8, -4);
  ctx.moveTo(8, -54);
  ctx.lineTo(11, -4);
  ctx.stroke();
  const coat = ctx.createLinearGradient(0, -132, 0, -46);
  coat.addColorStop(0, '#31556e');
  coat.addColorStop(1, '#223d52');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-25, -46);
  ctx.quadraticCurveTo(-30, -108, -16, -130);
  ctx.lineTo(18, -130);
  ctx.quadraticCurveTo(30, -104, 25, -46);
  ctx.quadraticCurveTo(0, -38, -25, -46);
  ctx.fill();
  ctx.strokeStyle = '#223d52';
  ctx.lineWidth = 13;
  const wave = Math.sin(t * 2.2) * 6;
  ctx.beginPath();
  ctx.moveTo(-18, -118);
  ctx.quadraticCurveTo(-38, -96, -34, -68);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(19, -118);
  ctx.quadraticCurveTo(40, -132 + wave, 44, -152 + wave);
  ctx.stroke();
  ctx.fillStyle = '#c98a5e';
  ctx.beginPath();
  ctx.arc(-34, -66, 7.5, 0, Math.PI * 2);
  ctx.arc(44, -154 + wave, 7.5, 0, Math.PI * 2);
  ctx.fill();
  // head, grey beard, flat cap
  ctx.fillStyle = '#d99a68';
  ctx.beginPath();
  ctx.arc(0, -148, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfd4d8';
  ctx.beginPath();
  ctx.moveTo(-15, -140);
  ctx.quadraticCurveTo(0, -104, 15, -140);
  ctx.quadraticCurveTo(8, -128, 0, -128);
  ctx.quadraticCurveTo(-8, -128, -15, -140);
  ctx.fill();
  ctx.fillStyle = '#5d4630';
  ctx.beginPath();
  ctx.ellipse(0, -164, 23, 9, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-26, -166, 52, 6);
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.arc(-6, -150, 2.4, 0, Math.PI * 2);
  ctx.arc(7, -150, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

LF.drawGrandmother = function (ctx, x, groundY) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.fillStyle = 'rgba(10,14,30,.35)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 32, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  const dress = ctx.createLinearGradient(0, -118, 0, 0);
  dress.addColorStop(0, '#7a4a72');
  dress.addColorStop(1, '#57334f');
  ctx.fillStyle = dress;
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(-24, -84, -12, -112);
  ctx.lineTo(14, -112);
  ctx.quadraticCurveTo(25, -80, 27, 0);
  ctx.quadraticCurveTo(0, 6, -26, 0);
  ctx.fill();
  ctx.strokeStyle = '#57334f';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(13, -102);
  ctx.quadraticCurveTo(32, -84, 34, -60);
  ctx.stroke();
  // woven jamu basket with bottles
  ctx.fillStyle = '#b07a3e';
  ctx.beginPath();
  ctx.moveTo(14, -58);
  ctx.lineTo(56, -58);
  ctx.lineTo(50, -22);
  ctx.lineTo(20, -22);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#7c5514';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(16, -48 + i * 10);
    ctx.lineTo(54, -48 + i * 10);
    ctx.stroke();
  }
  const bottleCols = ['#7fae4c', '#d9a441', '#b5524a'];
  bottleCols.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(22 + i * 12, -76, 8, 19);
    ctx.fillRect(24 + i * 12, -82, 4, 7);
  });
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.arc(-3, -128, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d99a68';
  ctx.beginPath();
  ctx.arc(3, -127, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f3ead8';
  ctx.beginPath();
  ctx.ellipse(-1, -141, 15, 7, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.arc(6, -128, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

LF.harbourHotspots = function (game) {
  const f = game.flags;
  return [
    { id: 'shell', x: 128, y: 520, w: 96, h: 76, walkX: 215,
      tag: f.shellTaken ? 'Wet planks' : 'Shiny shell',
      verb: () => (f.shellTaken ? 'Look at the wet planks' : 'Take the shiny shell') },
    { id: 'crab', x: 252, y: 408, w: 110, h: 118, walkX: 330, tag: 'Crab',
      verb: () => (LF.hasItem(game, 'shell') ? 'Trade the shell with the crab' : 'Talk to the crab') },
    { id: 'ferryman', x: 596, y: 372, w: 118, h: 208, walkX: 545, tag: 'Pak Darma',
      verb: () => 'Talk to Pak Darma, the ferryman' },
    { id: 'grandmother', x: 736, y: 402, w: 118, h: 182, walkX: 700, tag: 'Grandmother',
      verb: () => 'Talk to grandmother and her jamu basket' },
    { id: 'kiosk', x: 858, y: 300, w: 150, h: 252, walkX: 905, tag: 'Ticket kiosk',
      verb: () => (f.kioskOpen ? 'Look in the ticket kiosk' : 'Use the brass token on the kiosk') },
    { id: 'lantern-post', x: 1022, y: 268, w: 92, h: 300, walkX: 1000, tag: 'Lantern post',
      verb: () => (f.lanternLit ? 'Admire the lit harbour lantern' : 'Hang and light the lantern') },
    { id: 'bell', x: 1116, y: 252, w: 116, h: 220, walkX: 1120, tag: 'Tide bell',
      verb: () => 'Ring the tide bell' },
    { id: 'boathouse-door', x: 24, y: 300, w: 104, h: 252, walkX: 120, tag: 'Boathouse',
      verb: () => 'Enter the boathouse' },
  ];
};

LF.paintHarbour = function (ctx, game) {
  const t = game.t;
  const f = game.flags;
  // dusk sky
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, '#2c3a6e');
  sky.addColorStop(0.45, '#7a4a72');
  sky.addColorStop(0.78, '#e07a4a');
  sky.addColorStop(1, '#f6b45c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 480);
  // low sun and clouds
  LF.lanternGlow(ctx, 430, 428, 240, 0.8);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(430, 428, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(70,44,84,.55)';
  [[180, 96, 210], [560, 70, 260], [980, 110, 230], [760, 168, 180]].forEach((c) => {
    ctx.beginPath();
    ctx.ellipse(c[0], c[1], c[2] / 2, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(c[0] + 52, c[1] + 12, c[2] / 3, 15, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  // distant hills and lighthouse
  ctx.fillStyle = '#3d3468';
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(240, 372, 470, 446);
  ctx.quadraticCurveTo(760, 368, 1030, 440);
  ctx.quadraticCurveTo(1180, 402, 1280, 438);
  ctx.lineTo(1280, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8e2d4';
  ctx.fillRect(1176, 356, 22, 76);
  ctx.fillStyle = '#b5524a';
  ctx.fillRect(1176, 374, 22, 13);
  ctx.fillRect(1176, 400, 22, 13);
  LF.lanternGlow(ctx, 1187, 348, 60, 0.8);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(1180, 340, 14, 14);
  // water with sun path
  const water = ctx.createLinearGradient(0, 452, 0, 560);
  water.addColorStop(0, '#e88a52');
  water.addColorStop(0.35, '#7a4a72');
  water.addColorStop(1, '#2c3a6e');
  ctx.fillStyle = water;
  ctx.fillRect(0, 452, 1280, 118);
  ctx.strokeStyle = 'rgba(255,217,138,.75)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 26; i++) {
    const y = 462 + i * 4;
    const w = 26 + ((i * 53) % 90);
    const x = 430 - w / 2 + Math.sin(t * 1.6 + i * 1.9) * 16;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(200,220,255,.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 34; i++) {
    const x = (i * 173) % 1260 + Math.sin(t + i) * 8;
    const y = 466 + ((i * 37) % 92);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 34, y);
    ctx.stroke();
  }
  // moored ferry, left of centre
  const bobY = Math.sin(t * 1.1) * 3;
  ctx.save();
  ctx.translate(330, 452 + bobY);
  ctx.fillStyle = '#223d52';
  ctx.beginPath();
  ctx.moveTo(-190, 0);
  ctx.lineTo(190, 0);
  ctx.lineTo(150, 52);
  ctx.lineTo(-140, 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b5524a';
  ctx.fillRect(-190, -8, 380, 10);
  ctx.fillStyle = '#f3ead8';
  ctx.fillRect(-128, -74, 236, 66);
  ctx.fillStyle = '#31556e';
  ctx.fillRect(-140, -88, 262, 16);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#ffd98a';
    LF.roundedRect(ctx, -108 + i * 46, -58, 30, 34, 5);
    ctx.fill();
    ctx.strokeStyle = '#8a6a3b';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(138, -8);
  ctx.lineTo(138, -168);
  ctx.stroke();
  ctx.fillStyle = '#e07a4a';
  ctx.beginPath();
  ctx.moveTo(138, -168);
  ctx.lineTo(188, -152 + Math.sin(t * 3) * 4);
  ctx.lineTo(138, -136);
  ctx.closePath();
  ctx.fill();
  LF.drawLantern(ctx, 138, -112, 0.8, true, t);
  ctx.fillStyle = '#223d52';
  ctx.font = '700 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAST FERRY', 0, 34);
  ctx.restore();
  // dock planks
  const dock = ctx.createLinearGradient(0, 540, 0, 636);
  dock.addColorStop(0, '#8a6238');
  dock.addColorStop(1, '#5d3f22');
  ctx.fillStyle = dock;
  ctx.fillRect(0, 540, 1280, 96);
  ctx.strokeStyle = 'rgba(40,26,14,.55)';
  ctx.lineWidth = 2;
  for (let x = -60; x < 1340; x += 86) {
    ctx.beginPath();
    ctx.moveTo(x, 636);
    ctx.lineTo(x + 130, 540);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, 572);
  ctx.lineTo(1280, 572);
  ctx.moveTo(0, 604);
  ctx.lineTo(1280, 604);
  ctx.stroke();
  // pilings
  [70, 300, 640, 980, 1210].forEach((x) => {
    ctx.fillStyle = '#4a3520';
    ctx.fillRect(x, 512, 20, 92);
    ctx.fillStyle = '#5d452a';
    ctx.fillRect(x, 512, 20, 10);
  });
  // boathouse wall and door, far left
  ctx.fillStyle = '#4a3a5e';
  ctx.fillRect(0, 252, 128, 300);
  ctx.fillStyle = '#3a2d4a';
  for (let y = 262; y < 552; y += 30) ctx.fillRect(0, y, 128, 4);
  ctx.fillStyle = '#6e4a26';
  LF.roundedRect(ctx, 30, 330, 74, 222, 8);
  ctx.fill();
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  LF.roundedRect(ctx, 44, 352, 46, 52, 6);
  ctx.fill();
  ctx.strokeRect(44, 352, 46, 52);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(92, 452, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c2140';
  ctx.beginPath();
  ctx.moveTo(-8, 262);
  ctx.lineTo(64, 206);
  ctx.lineTo(140, 262);
  ctx.closePath();
  ctx.fill();
  // shiny shell on the planks
  if (!f.shellTaken) {
    LF.drawItemIcon(ctx, 'shell', 172, 562, game);
    LF.sparkle(ctx, 196, 532, 13, t, 0.4);
    LF.sparkle(ctx, 150, 544, 9, t, 2.1);
  }
  // crab on its piling, guarding the token
  ctx.fillStyle = '#4a3520';
  ctx.fillRect(282, 470, 34, 92);
  ctx.save();
  ctx.translate(299, 452);
  ctx.fillStyle = '#c4503a';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e0684e';
  ctx.beginPath();
  ctx.ellipse(0, -5, 26, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  const clawWave = Math.sin(t * 3.4) * 5;
  [[-40, -16 + clawWave], [40, -16 - clawWave]].forEach((c) => {
    ctx.fillStyle = '#c4503a';
    ctx.beginPath();
    ctx.arc(c[0], c[1], 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f3ead8';
    ctx.beginPath();
    ctx.moveTo(c[0], c[1] - 4);
    ctx.lineTo(c[0] + (c[0] < 0 ? -16 : 16), c[1] - 14);
    ctx.lineTo(c[0] + (c[0] < 0 ? -4 : 4), c[1] + 2);
    ctx.closePath();
    ctx.fill();
  });
  ctx.strokeStyle = '#a83e2c';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(side * 26, 8 + i * 5);
      ctx.lineTo(side * (46 + i * 5), 20 + i * 7);
      ctx.stroke();
    }
  });
  ctx.strokeStyle = '#7c2c1e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -18);
  ctx.lineTo(-12, -32);
  ctx.moveTo(10, -18);
  ctx.lineTo(12, -32);
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-12, -34, 7, 0, Math.PI * 2);
  ctx.arc(12, -34, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2a24';
  ctx.beginPath();
  ctx.arc(-12, -34, 3.2, 0, Math.PI * 2);
  ctx.arc(12, -34, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (!f.crabFed) LF.drawItemIcon(ctx, 'token', 352, 540, game);
  // people
  LF.drawFerryman(ctx, 652, 580, t);
  LF.drawGrandmother(ctx, 788, 582);
  // ticket kiosk
  ctx.save();
  ctx.translate(933, 552);
  ctx.fillStyle = '#31556e';
  ctx.fillRect(-66, -196, 132, 196);
  ctx.fillStyle = '#223d52';
  for (let y = -186; y < -6; y += 26) ctx.fillRect(-66, y, 132, 3);
  ctx.fillStyle = '#b5524a';
  ctx.beginPath();
  ctx.moveTo(-84, -196);
  ctx.lineTo(0, -248);
  ctx.lineTo(84, -196);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f3ead8';
  LF.roundedRect(ctx, -58, -232, 116, 34, 8);
  ctx.fill();
  ctx.fillStyle = '#223d52';
  ctx.font = '700 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TICKETS', 0, -208);
  ctx.fillStyle = f.kioskOpen ? '#ffd98a' : '#9fb4c4';
  LF.roundedRect(ctx, -44, -178, 88, 84, 8);
  ctx.fill();
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -178);
  ctx.lineTo(0, -94);
  ctx.stroke();
  if (!f.kioskOpen) {
    LF.drawItemIcon(ctx, 'oil', 0, -136, game);
  } else {
    ctx.fillStyle = '#7a4a21';
    ctx.font = 'italic 600 17px Georgia, serif';
    ctx.fillText('open!', 0, -130);
  }
  // token slot plate
  ctx.fillStyle = '#d9a441';
  LF.roundedRect(ctx, -30, -78, 60, 44, 8);
  ctx.fill();
  ctx.fillStyle = '#5d3f22';
  ctx.fillRect(-4, -70, 8, 28);
  ctx.font = '700 13px Georgia, serif';
  ctx.fillText('TOKEN', 0, -40);
  ctx.restore();
  // harbour lantern post
  ctx.fillStyle = '#2e2a24';
  ctx.fillRect(1062, 330, 12, 232);
  ctx.beginPath();
  ctx.moveTo(1040, 562);
  ctx.lineTo(1096, 562);
  ctx.lineTo(1082, 532);
  ctx.lineTo(1054, 532);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2e2a24';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(1068, 334);
  ctx.quadraticCurveTo(1068, 300, 1044, 296);
  ctx.stroke();
  LF.drawLantern(ctx, 1040, 330, 1.55, f.lanternLit, t);
  // tide bell frame
  ctx.strokeStyle = '#4a3520';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(1136, 562);
  ctx.lineTo(1150, 300);
  ctx.moveTo(1216, 562);
  ctx.lineTo(1202, 300);
  ctx.moveTo(1132, 302);
  ctx.lineTo(1220, 302);
  ctx.stroke();
  const swing = f.lanternLit ? Math.sin(t * 2.4) * 0.05 : 0;
  ctx.save();
  ctx.translate(1176, 306);
  ctx.rotate(swing);
  ctx.strokeStyle = '#3a2a1c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 26);
  ctx.stroke();
  const bellGrad = ctx.createLinearGradient(-40, 26, 40, 110);
  bellGrad.addColorStop(0, '#ffe9a8');
  bellGrad.addColorStop(0.55, '#d9a441');
  bellGrad.addColorStop(1, '#9a6c1e');
  ctx.fillStyle = bellGrad;
  ctx.beginPath();
  ctx.moveTo(-16, 26);
  ctx.quadraticCurveTo(-38, 62, -44, 102);
  ctx.lineTo(44, 102);
  ctx.quadraticCurveTo(38, 62, 16, 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7c5514';
  ctx.fillRect(-48, 100, 96, 12);
  ctx.beginPath();
  ctx.arc(0, 122, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  if (f.lanternLit && !f.ended) LF.sparkle(ctx, 1176, 380, 14, t, 0.9);
  LF.fireflies(ctx, t, 16, 300, 540);
};
