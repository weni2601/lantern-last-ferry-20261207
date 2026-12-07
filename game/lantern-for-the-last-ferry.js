// Lantern for the Last Ferry: boot, frame loop, objective banner and the
// staged story moments the maker screenshots (cover, boathouse, dialogue,
// ending) — each one a real render of this same game code.
window.LF = window.LF || {};

LF.bubbleAnchor = function (game, who) {
  if (who === 'ferryman') {
    return game.scene === 'ferry' ? { x: 648, y: 414 } : { x: 652, y: 420 };
  }
  if (who === 'grandmother') {
    return game.scene === 'ferry' ? { x: 1052, y: 446 } : { x: 788, y: 442 };
  }
  return { x: game.sari.x, y: game.sari.y - 168 };
};

LF.speakerName = function (who) {
  if (who === 'ferryman') return 'Pak Darma';
  if (who === 'grandmother') return 'Grandmother';
  return 'Sari';
};

LF.drawObjectiveBanner = function (ctx, game) {
  const text = '✦ ' + LF.objectiveText(game);
  ctx.font = '700 20px Georgia, serif';
  const w = ctx.measureText(text).width + 40;
  ctx.fillStyle = 'rgba(18,24,46,.88)';
  LF.roundedRect(ctx, 18, 16, w, 42, 21);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,196,92,.8)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 38, 38);
  ctx.fillStyle = 'rgba(255,233,196,.9)';
  ctx.font = 'italic 600 17px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Lantern for the Last Ferry', 1262, 38);
};

LF.drawFrame = function (ctx, game) {
  if (game.scene === 'boathouse') LF.paintBoathouse(ctx, game);
  else if (game.scene === 'ferry') LF.paintFerryDeck(ctx, game);
  else LF.paintHarbour(ctx, game);
  const moving = game.sari.targetX !== null;
  LF.drawSari(ctx, game.sari.x, game.sari.y, game.sari.face, game.sari.walkPhase, moving);
  LF.drawHotspotTags(ctx, game);
  LF.drawObjectiveBanner(ctx, game);
  if (game.bubble && game.t < game.bubble.until && !game.dialogue) {
    const anchor = LF.bubbleAnchor(game, game.bubble.who);
    LF.speechBubble(ctx, anchor.x, anchor.y, LF.speakerName(game.bubble.who), game.bubble.text);
  }
  LF.drawDialogueChoices(ctx, game);
  LF.drawInventoryStrip(ctx, game);
  LF.drawCursorVerb(ctx, game);
};

// Stage a story moment for a screenshot: same state a player reaches,
// frozen at a flattering second so the render is steady.
LF.stageScreenshotMoment = function (game, name) {
  game.frozen = true;
  game.t = 12.5;
  if (name === 'cover') {
    game.scene = 'harbour';
    game.inventory = ['lantern', 'token'];
    game.flags.shellTaken = true;
    game.flags.crabFed = true;
    game.flags.choice = 'promise';
    game.sari.x = 478;
    game.sari.face = 1;
    game.mouse = { x: 1176, y: 372 };
    game.hover = LF.hotspotAt(game, 1176, 372);
    LF.say(game, 'ferryman', 'Light the harbour lantern, Sari — the last ferry is waiting!', 999);
  } else if (name === 'boathouse') {
    game.scene = 'boathouse';
    game.inventory = ['lantern', 'oil'];
    game.flags.shellTaken = true;
    game.flags.crabFed = true;
    game.flags.kioskOpen = true;
    game.flags.oilTaken = true;
    game.flags.choice = 'promise';
    game.sari.x = 545;
    game.sari.face = 1;
    game.mouse = { x: 775, y: 452 };
    game.hover = LF.hotspotAt(game, 775, 452);
    LF.say(game, 'sari', 'One bottle of lamp oil — just enough.', 999);
  } else if (name === 'dialogue') {
    game.scene = 'harbour';
    game.inventory = ['lantern', 'shell'];
    game.flags.shellTaken = true;
    game.sari.x = 500;
    game.sari.face = 1;
    game.mouse = { x: 640, y: 580 };
    LF.talkToFerryman(game);
  } else if (name === 'ending') {
    game.scene = 'ferry';
    game.inventory = ['lantern'];
    game.flags.shellTaken = true;
    game.flags.crabFed = true;
    game.flags.kioskOpen = true;
    game.flags.oilTaken = true;
    game.flags.lanternFilled = true;
    game.flags.lanternLit = true;
    game.flags.bellRings = 3;
    game.flags.choice = 'promise';
    game.flags.ended = true;
    game.sari.x = 478;
    game.sari.face = 1;
    game.mouse = { x: 896, y: 322 };
    game.hover = null;
    LF.say(game, 'ferryman', LF.ferrymanEndingLine(game), 999);
  }
};

LF.bootLanternGame = function () {
  const canvas = document.getElementById('harbour-canvas');
  const ctx = canvas.getContext('2d');
  const game = LF.newGame();
  window.__lanternGame = game;
  const shot = (window.location.hash || '').replace('#', '');
  if (['cover', 'boathouse', 'dialogue', 'ending'].indexOf(shot) >= 0) {
    LF.stageScreenshotMoment(game, shot);
  } else {
    LF.say(game, 'ferryman', 'Sari! Dark is coming — the last ferry needs its lantern!', 6);
  }
  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (1280 / rect.width),
      y: (event.clientY - rect.top) * (720 / rect.height),
    };
  }
  canvas.addEventListener('mousemove', (event) => {
    const p = toGameCoords(event);
    game.mouse = p;
    game.hover = LF.hotspotAt(game, p.x, p.y);
  });
  canvas.addEventListener('click', (event) => {
    const p = toGameCoords(event);
    game.mouse = p;
    LF.clickAt(game, p.x, p.y);
    game.hover = LF.hotspotAt(game, p.x, p.y);
  });
  window.addEventListener('keydown', (event) => {
    if (['ArrowLeft', 'ArrowRight', ' '].indexOf(event.key) >= 0) event.preventDefault();
    LF.pressKey(game, event.key);
  });
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!game.frozen) {
      game.t += dt;
      LF.walkSariToward(game, dt);
    }
    LF.drawFrame(ctx, game);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};

LF.bootLanternGame();
