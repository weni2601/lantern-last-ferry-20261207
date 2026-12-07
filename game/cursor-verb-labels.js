// Cursor verb labels: hovering anything usable glows it, tags it by name
// and tells the player exactly what a click will do.
window.LF = window.LF || {};

LF.sceneHotspots = function (game) {
  if (game.scene === 'boathouse') return LF.boathouseHotspots(game);
  if (game.scene === 'ferry') return LF.ferryHotspots(game);
  return LF.harbourHotspots(game);
};

LF.hotspotAt = function (game, x, y) {
  const spots = LF.sceneHotspots(game);
  for (let i = spots.length - 1; i >= 0; i--) {
    const s = spots[i];
    if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s;
  }
  return null;
};

LF.drawHotspotTags = function (ctx, game) {
  if (!game.showTags) return;
  LF.sceneHotspots(game).forEach((spot, i) => {
    const hovered = game.hover && game.hover.id === spot.id;
    if (hovered) {
      ctx.strokeStyle = 'rgba(255,196,92,.95)';
      ctx.lineWidth = 3;
      ctx.setLineDash([9, 7]);
      LF.roundedRect(ctx, spot.x - 4, spot.y - 4, spot.w + 8, spot.h + 8, 16);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    LF.sparkle(ctx, spot.x + spot.w - 8, spot.y + 10, hovered ? 13 : 9, game.t, i * 1.4);
    LF.nameTag(ctx, spot.x + spot.w / 2, Math.max(24, spot.y - 14), spot.tag, hovered);
  });
};

LF.drawCursorVerb = function (ctx, game) {
  if (!game.hover || game.dialogue) return;
  const text = game.hover.verb();
  ctx.font = '700 20px Georgia, serif';
  const w = ctx.measureText(text).width + 34;
  const x = Math.max(10, Math.min(1280 - w - 10, game.mouse.x - w / 2));
  const y = Math.min(596, game.mouse.y + 26);
  ctx.fillStyle = 'rgba(24,30,52,.94)';
  LF.roundedRect(ctx, x, y, w, 38, 19);
  ctx.fill();
  ctx.strokeStyle = '#ffc45c';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 20);
  // little lantern cursor dot
  LF.lanternGlow(ctx, game.mouse.x, game.mouse.y, 26, 0.8);
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath();
  ctx.arc(game.mouse.x, game.mouse.y, 4, 0, Math.PI * 2);
  ctx.fill();
};
