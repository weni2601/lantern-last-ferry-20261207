// The ferry deck at night: the lit lantern, grandmother aboard with her
// jamu basket, Pak Darma remembering Sari's words, and the way home.
window.LF = window.LF || {};

LF.ferryHotspots = function (game) {
  return [
    { id: 'ferry-lantern', x: 872, y: 240, w: 110, h: 190, walkX: 850, tag: 'Lit lantern',
      verb: () => 'Admire the lantern that lit the way' },
    { id: 'ferryman', x: 640, y: 360, w: 120, h: 210, walkX: 600, tag: 'Pak Darma',
      verb: () => 'Talk to Pak Darma' },
    { id: 'grandmother', x: 990, y: 396, w: 120, h: 186, walkX: 950, tag: 'Grandmother',
      verb: () => 'Talk to grandmother' },
    { id: 'play-again', x: 96, y: 470, w: 210, h: 96, walkX: 300, tag: 'Another dusk',
      verb: () => 'Play another dusk (start again)' },
  ];
};

LF.paintFerryDeck = function (ctx, game) {
  const t = game.t;
  // night sky and stars
  const sky = ctx.createLinearGradient(0, 0, 0, 470);
  sky.addColorStop(0, '#0d1430');
  sky.addColorStop(0.7, '#24305e');
  sky.addColorStop(1, '#3d3468');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 480);
  for (let i = 0; i < 130; i++) {
    const x = (i * 211) % 1280;
    const y = (i * 97) % 330;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.5 + i * 1.3));
    ctx.fillStyle = 'rgba(255,246,220,' + tw + ')';
    ctx.beginPath();
    ctx.arc(x, y, i % 7 === 0 ? 2.4 : 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // moon and its halo
  LF.lanternGlow(ctx, 180, 118, 150, 0.55);
  ctx.fillStyle = '#f6ecd2';
  ctx.beginPath();
  ctx.arc(180, 118, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(190,180,150,.5)';
  [[162, 104, 9], [196, 132, 7], [178, 142, 5]].forEach((c) => {
    ctx.beginPath();
    ctx.arc(c[0], c[1], c[2], 0, Math.PI * 2);
    ctx.fill();
  });
  // far shore lights
  ctx.fillStyle = '#1a2145';
  ctx.beginPath();
  ctx.moveTo(0, 452);
  ctx.quadraticCurveTo(360, 398, 720, 444);
  ctx.quadraticCurveTo(1020, 404, 1280, 442);
  ctx.lineTo(1280, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 22; i++) {
    const x = 40 + i * 56 + ((i * 31) % 22);
    const y = 440 + ((i * 17) % 16);
    LF.lanternGlow(ctx, x, y, 22, 0.7);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(x - 2, y - 2, 4, 4);
  }
  // night water
  const water = ctx.createLinearGradient(0, 452, 0, 560);
  water.addColorStop(0, '#2c3a6e');
  water.addColorStop(1, '#141c3c');
  ctx.fillStyle = water;
  ctx.fillRect(0, 452, 1280, 118);
  ctx.strokeStyle = 'rgba(246,236,210,.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 20; i++) {
    const y = 462 + i * 5;
    const w = 24 + ((i * 47) % 80);
    const x = 180 - w / 2 + Math.sin(t * 1.4 + i * 2.1) * 14;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(160,190,240,.3)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 30; i++) {
    const x = (i * 197) % 1260 + Math.sin(t + i) * 7;
    const y = 468 + ((i * 41) % 88);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 36, y);
    ctx.stroke();
  }
  // ferry cabin behind the deck
  ctx.fillStyle = '#f3ead8';
  LF.roundedRect(ctx, 330, 300, 430, 196, 14);
  ctx.fill();
  ctx.fillStyle = '#31556e';
  ctx.fillRect(312, 278, 466, 30);
  for (let i = 0; i < 4; i++) {
    const wx = 368 + i * 100;
    LF.lanternGlow(ctx, wx + 32, 376, 66, 0.75);
    ctx.fillStyle = '#ffd98a';
    LF.roundedRect(ctx, wx, 340, 64, 72, 8);
    ctx.fill();
    ctx.strokeStyle = '#8a6a3b';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(wx + 32, 340);
    ctx.lineTo(wx + 32, 412);
    ctx.stroke();
  }
  ctx.fillStyle = '#223d52';
  ctx.font = '700 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAST FERRY', 545, 462);
  // mast with flag and string lights
  ctx.strokeStyle = '#2e2015';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(545, 278);
  ctx.lineTo(545, 92);
  ctx.stroke();
  ctx.fillStyle = '#e07a4a';
  ctx.beginPath();
  ctx.moveTo(545, 92);
  ctx.lineTo(612, 110 + Math.sin(t * 3) * 5);
  ctx.lineTo(545, 130);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,233,196,.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(545, 130);
  ctx.quadraticCurveTo(760, 230, 1010, 250);
  ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const p = i / 10;
    const x = (1 - p) * (1 - p) * 545 + 2 * (1 - p) * p * 760 + p * p * 1010;
    const y = (1 - p) * (1 - p) * 130 + 2 * (1 - p) * p * 230 + p * p * 250;
    LF.lanternGlow(ctx, x, y + 8, 30, 0.8);
    ctx.fillStyle = i % 2 ? '#ffd98a' : '#ffb45c';
    ctx.beginPath();
    ctx.arc(x, y + 8, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // deck planks and railing
  const deck = ctx.createLinearGradient(0, 530, 0, 636);
  deck.addColorStop(0, '#6e4a26');
  deck.addColorStop(1, '#453016');
  ctx.fillStyle = deck;
  ctx.fillRect(0, 530, 1280, 106);
  ctx.strokeStyle = 'rgba(30,20,12,.55)';
  ctx.lineWidth = 2;
  for (let x = -60; x < 1340; x += 92) {
    ctx.beginPath();
    ctx.moveTo(x, 636);
    ctx.lineTo(x + 120, 530);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2e2a24';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, 522);
  ctx.lineTo(1280, 522);
  ctx.stroke();
  ctx.lineWidth = 5;
  for (let x = 30; x < 1280; x += 86) {
    ctx.beginPath();
    ctx.moveTo(x, 522);
    ctx.lineTo(x, 566);
    ctx.stroke();
  }
  // the lit harbour lantern, hung on deck
  ctx.strokeStyle = '#2e2a24';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(927, 560);
  ctx.lineTo(927, 318);
  ctx.quadraticCurveTo(927, 288, 900, 284);
  ctx.stroke();
  LF.drawLantern(ctx, 896, 322, 1.7, true, t);
  // people: ferryman, grandmother aboard
  LF.drawFerryman(ctx, 700, 584, t);
  LF.drawGrandmother(ctx, 1052, 586);
  // play-again sign
  ctx.fillStyle = '#31556e';
  LF.roundedRect(ctx, 104, 478, 196, 80, 12);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#ffe9c4';
  ctx.font = '700 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('ANOTHER DUSK', 202, 512);
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('play again', 202, 538);
  ctx.fillStyle = '#453016';
  ctx.fillRect(190, 558, 10, 40);
  // closing title ribbon
  ctx.fillStyle = 'rgba(18,24,46,.85)';
  LF.roundedRect(ctx, 390, 26, 500, 56, 28);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = '700 27px Georgia, serif';
  ctx.fillText('✦ The last ferry sails ✦', 640, 63);
  LF.fireflies(ctx, t, 12, 300, 530);
};
