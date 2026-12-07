// Lantern lighting and painted-canvas helpers: warm glows, sparkles,
// fireflies, name-tag pills and rounded shapes shared by every scene.
window.LF = window.LF || {};

LF.roundedRect = function (ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

LF.lanternGlow = function (ctx, x, y, radius, strength) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
  g.addColorStop(0, 'rgba(255,214,130,' + (0.85 * strength) + ')');
  g.addColorStop(0.35, 'rgba(255,170,80,' + (0.38 * strength) + ')');
  g.addColorStop(1, 'rgba(255,150,60,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
};

LF.drawLantern = function (ctx, x, y, scale, lit, t) {
  const flicker = lit ? 1 + Math.sin(t * 9 + x) * 0.06 : 1;
  if (lit) LF.lanternGlow(ctx, x, y, 120 * scale * flicker, 0.9);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -26, 9, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(-13, -20, 26, 6);
  ctx.fillRect(-13, 16, 26, 6);
  const glass = ctx.createLinearGradient(0, -14, 0, 16);
  if (lit) {
    glass.addColorStop(0, '#ffe9a8');
    glass.addColorStop(1, '#ff9d45');
  } else {
    glass.addColorStop(0, '#9fb4c4');
    glass.addColorStop(1, '#5d7488');
  }
  ctx.fillStyle = glass;
  ctx.fillRect(-10, -14, 20, 30);
  if (lit) {
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.ellipse(0, 3, 4.5, 9 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(44,33,24,.85)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-10, -14, 20, 30);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(0, 16);
  ctx.stroke();
  ctx.restore();
};

LF.sparkle = function (ctx, x, y, r, t, phase) {
  const pulse = 0.65 + 0.35 * Math.sin(t * 3.2 + phase);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(t * 0.7 + phase);
  ctx.fillStyle = 'rgba(255,236,170,' + pulse + ')';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.32;
    const a = (i / 8) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
};

LF.fireflies = function (ctx, t, count, top, bottom) {
  for (let i = 0; i < count; i++) {
    const seed = i * 137.5;
    const x = ((seed * 7.3) % 1240) + 20 + Math.sin(t * 0.6 + i * 1.7) * 26;
    const y = top + ((seed * 3.1) % (bottom - top)) + Math.cos(t * 0.8 + i * 2.3) * 14;
    const glow = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + i * 2.1));
    ctx.fillStyle = 'rgba(255,240,170,' + glow + ')';
    ctx.beginPath();
    ctx.arc(x, y, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
};

LF.nameTag = function (ctx, x, y, text, highlighted) {
  ctx.font = '600 17px Georgia, serif';
  const w = ctx.measureText(text).width + 22;
  ctx.fillStyle = highlighted ? 'rgba(255,196,92,.96)' : 'rgba(24,30,52,.82)';
  LF.roundedRect(ctx, x - w / 2, y - 15, w, 30, 15);
  ctx.fill();
  ctx.strokeStyle = highlighted ? '#8a5a1e' : 'rgba(255,220,160,.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = highlighted ? '#3a2708' : '#ffe9c4';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
};

LF.speechBubble = function (ctx, x, y, speaker, text) {
  ctx.font = '600 21px Georgia, serif';
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    if (ctx.measureText(line + ' ' + word).width > 400 && line) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + ' ' + word : word;
    }
  }
  if (line) lines.push(line);
  const w = Math.max.apply(null, lines.map((l) => ctx.measureText(l).width)) + 36;
  const h = lines.length * 27 + 44;
  const bx = Math.max(14, Math.min(1280 - w - 14, x - w / 2));
  const by = Math.max(12, y - h - 26);
  ctx.fillStyle = 'rgba(255,250,238,.97)';
  LF.roundedRect(ctx, bx, by, w, h, 16);
  ctx.fill();
  ctx.strokeStyle = '#8a6a3b';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 10, by + h - 2);
  ctx.lineTo(x + 12, by + h - 2);
  ctx.lineTo(x + 2, by + h + 18);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,238,.97)';
  ctx.fill();
  ctx.fillStyle = '#a3542a';
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(speaker.toUpperCase(), bx + 18, by + 24);
  ctx.fillStyle = '#2e2a24';
  ctx.font = '600 21px Georgia, serif';
  lines.forEach((l, i) => ctx.fillText(l, bx + 18, by + 52 + i * 27));
};
