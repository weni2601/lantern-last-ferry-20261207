// Walking and clicking: Sari answers at once, strolls to what you clicked
// with a swinging step, then uses it. Arrows walk, E uses, 1/2 answer.
window.LF = window.LF || {};

LF.walkSariToward = function (game, dt) {
  const sari = game.sari;
  if (sari.targetX === null) {
    sari.walkPhase += dt * 2;
    return false;
  }
  const dx = sari.targetX - sari.x;
  const step = 340 * dt;
  if (Math.abs(dx) <= step) {
    sari.x = sari.targetX;
    sari.targetX = null;
    sari.walkPhase = 0;
    if (sari.pending) {
      const action = sari.pending;
      sari.pending = null;
      LF.useHotspot(game, action);
    }
    return false;
  }
  sari.face = dx > 0 ? 1 : -1;
  sari.x += Math.sign(dx) * step;
  const before = Math.floor(sari.walkPhase / Math.PI);
  sari.walkPhase += dt * 11;
  if (Math.floor(sari.walkPhase / Math.PI) !== before) LF.soundFootstep();
  return true;
};

LF.clickAt = function (game, x, y) {
  LF.wakeAudio();
  if (game.dialogue) {
    for (let i = 0; i < game.dialogue.choices.length; i++) {
      const cy = 436 + 122 + i * 44;
      if (x > 218 && x < 1062 && y > cy - 25 && y < cy + 11) {
        LF.chooseDialogue(game, i);
        return;
      }
    }
    return;
  }
  // inventory strip: select or deselect an object
  if (y >= 636) {
    game.inventory.forEach((item, i) => {
      const ix = 190 + i * 150;
      if (x >= ix - 62 && x <= ix + 70) {
        game.selected = game.selected === item ? null : item;
        LF.soundDialogue();
        if (game.selected) {
          LF.say(game, 'sari', LF.ITEMS[item].name + ' — ' + LF.ITEMS[item].hint, 3);
        }
      }
    });
    return;
  }
  const spot = LF.hotspotAt(game, x, y);
  if (spot) {
    game.sari.face = spot.walkX >= game.sari.x ? 1 : -1;
    if (Math.abs(spot.walkX - game.sari.x) < 26) {
      LF.useHotspot(game, spot.id);
    } else {
      game.sari.targetX = spot.walkX;
      game.sari.pending = spot.id;
    }
  } else {
    game.sari.targetX = Math.max(60, Math.min(1220, x));
    game.sari.pending = null;
  }
};

LF.pressKey = function (game, key) {
  LF.wakeAudio();
  const k = key.toLowerCase();
  if (game.dialogue) {
    if (k === '1') LF.chooseDialogue(game, 0);
    if (k === '2') LF.chooseDialogue(game, 1);
    return;
  }
  if (k === 'arrowleft' || k === 'a') {
    game.sari.targetX = Math.max(60, game.sari.x - 190);
    game.sari.pending = null;
  } else if (k === 'arrowright' || k === 'd') {
    game.sari.targetX = Math.min(1220, game.sari.x + 190);
    game.sari.pending = null;
  } else if (k === 'e' || k === 'enter' || k === ' ') {
    let best = null;
    let bestDist = 1e9;
    LF.sceneHotspots(game).forEach((spot) => {
      const dist = Math.abs(spot.walkX - game.sari.x);
      if (dist < bestDist) {
        bestDist = dist;
        best = spot;
      }
    });
    if (best) {
      if (bestDist < 26) LF.useHotspot(game, best.id);
      else {
        game.sari.targetX = best.walkX;
        game.sari.pending = best.id;
      }
    }
  } else if (k === 'h') {
    game.showTags = !game.showTags;
  } else if (k === 'escape') {
    game.selected = null;
  } else if (k === 'r' && game.flags.ended) {
    LF.useHotspot(game, 'play-again');
  }
};
