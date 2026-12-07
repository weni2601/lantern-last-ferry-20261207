// Inventory and the story puzzle chain: shiny shell to the crab, brass
// token to the ticket kiosk, lamp oil to the lantern, then the tide bell.
window.LF = window.LF || {};

LF.ITEMS = {
  lantern: { name: 'Harbour lantern', hint: 'Unlit. It needs lamp oil.' },
  shell: { name: 'Shiny shell', hint: 'It glitters like a coin.' },
  token: { name: 'Brass token', hint: 'Stamped with a little ferry.' },
  oil: { name: 'Lamp oil', hint: 'One bottle, enough for tonight.' },
};

LF.newGame = function () {
  return {
    scene: 'harbour',
    t: 0,
    frozen: false,
    sari: { x: 470, y: 572, targetX: null, face: 1, walkPhase: 0, pending: null },
    inventory: ['lantern'],
    selected: null,
    flags: {
      shellTaken: false, crabFed: false, kioskOpen: false, oilTaken: false,
      lanternFilled: false, lanternLit: false, bellRings: 0,
      choice: null, talkedToFerryman: false, ended: false,
    },
    bubble: null,
    dialogue: null,
    hover: null,
    mouse: { x: 640, y: 360 },
    showTags: true,
  };
};

LF.say = function (game, who, text, seconds) {
  game.bubble = { who: who, text: text, until: game.t + (seconds || 4.5) };
};

LF.hasItem = function (game, item) {
  return game.inventory.indexOf(item) >= 0;
};

LF.giveItem = function (game, item) {
  if (!LF.hasItem(game, item)) game.inventory.push(item);
};

LF.takeItem = function (game, item) {
  game.inventory = game.inventory.filter((held) => held !== item);
  if (game.selected === item) game.selected = null;
};

LF.objectiveText = function (game) {
  const f = game.flags;
  if (f.ended) return 'Thank you for playing';
  if (f.lanternLit) return 'Ring the tide bell three times (' + f.bellRings + ' of 3)';
  if (f.lanternFilled) return 'Hang the filled lantern on the harbour post';
  if (LF.hasItem(game, 'oil')) return 'Fill the lantern at the boathouse workbench';
  if (LF.hasItem(game, 'token')) return 'Spend the brass token at the ticket kiosk';
  if (LF.hasItem(game, 'shell')) return 'The crab on the piling loves shiny things';
  if (!f.shellTaken) return 'Find something shiny on the dock';
  return 'Light the harbour lantern before dark';
};

// One sensible story action per hotspot. Clicking with the right object
// selected (or simply held) does the obvious thing at once.
LF.useHotspot = function (game, id) {
  const f = game.flags;
  if (id === 'shell') {
    if (!f.shellTaken) {
      f.shellTaken = true;
      LF.giveItem(game, 'shell');
      LF.soundPickup();
      LF.say(game, 'sari', 'A shiny shell! It glitters like a coin in the dusk.');
    } else LF.say(game, 'sari', 'Only wet planks and footprints here now.');
  } else if (id === 'crab') {
    if (LF.hasItem(game, 'shell')) {
      LF.takeItem(game, 'shell');
      f.crabFed = true;
      LF.giveItem(game, 'token');
      LF.soundTrade();
      LF.say(game, 'sari', 'A trade! The crab takes the shell and drops a brass token.');
    } else if (f.crabFed) {
      LF.say(game, 'sari', 'The crab polishes its new shell, very pleased.');
    } else {
      LF.say(game, 'sari', 'The crab guards a brass token. It keeps eyeing shiny things.');
    }
  } else if (id === 'kiosk') {
    if (!f.kioskOpen && LF.hasItem(game, 'token')) {
      LF.takeItem(game, 'token');
      f.kioskOpen = true;
      f.oilTaken = true;
      LF.giveItem(game, 'oil');
      LF.soundTrade();
      LF.say(game, 'sari', 'The token turns, the kiosk cabinet clicks open: lamp oil!');
    } else if (f.kioskOpen) {
      LF.say(game, 'sari', 'Ferry timetables, twine, and an empty oil shelf.');
    } else {
      LF.say(game, 'sari', 'Locked. The slot wants a brass ferry token.');
    }
  } else if (id === 'workbench') {
    if (!f.lanternFilled && LF.hasItem(game, 'oil')) {
      LF.takeItem(game, 'oil');
      f.lanternFilled = true;
      LF.soundPickup();
      LF.say(game, 'sari', 'Filled to the brim. Now the harbour post, and a match.');
    } else if (f.lanternFilled) {
      LF.say(game, 'sari', 'Oil stains, a wick trimmer, and yesterday\'s ferry log.');
    } else {
      LF.say(game, 'sari', 'A workbench for filling lanterns — but I have no oil yet.');
    }
  } else if (id === 'lantern-post') {
    if (f.lanternLit) {
      LF.say(game, 'sari', 'It burns steady and gold. The ferry can see us now.');
    } else if (f.lanternFilled) {
      f.lanternLit = true;
      LF.soundLanternLit();
      LF.say(game, 'ferryman', 'There she glows! Now ring the tide bell, Sari — three times!');
    } else {
      LF.say(game, 'sari', 'The harbour post waits for a filled, lit lantern.');
    }
  } else if (id === 'bell') {
    LF.soundBell();
    if (!f.lanternLit) {
      LF.say(game, 'ferryman', 'No light, no ferry, Sari. The lantern first!');
    } else if (!f.ended) {
      f.bellRings += 1;
      if (f.bellRings >= 3) {
        f.ended = true;
        game.scene = 'ferry';
        game.sari.x = 560;
        game.sari.targetX = null;
        LF.soundSplash();
        LF.say(game, 'ferryman', LF.ferrymanEndingLine(game), 9);
      } else {
        LF.say(game, 'sari', 'One ring rolls over the water... (' + f.bellRings + ' of 3)');
      }
    }
  } else if (id === 'ferryman') {
    LF.talkToFerryman(game);
  } else if (id === 'grandmother') {
    LF.say(game, 'grandmother', 'My jamu basket and I must reach my sister tonight, dear.');
  } else if (id === 'boathouse-door') {
    game.scene = 'boathouse';
    game.sari.x = 215;
    game.sari.targetX = null;
    LF.say(game, 'sari', 'The boathouse smells of tar, rope and lamp oil.', 3.5);
  } else if (id === 'boathouse-exit') {
    game.scene = 'harbour';
    game.sari.x = 1085;
    game.sari.targetX = null;
  } else if (id === 'jars') {
    LF.say(game, 'sari', 'Pickled chillies, dried fish, and one very old biscuit tin.');
  } else if (id === 'net') {
    LF.say(game, 'sari', 'A mended net, still smelling of the morning tide.');
  } else if (id === 'cat') {
    LF.say(game, 'sari', 'Captain the boathouse cat supervises everything. Asleep.');
  } else if (id === 'ferry-lantern') {
    LF.say(game, 'sari', 'It lit the way. That is the whole job, done well.');
  } else if (id === 'play-again') {
    const fresh = LF.newGame();
    Object.assign(game, fresh);
    LF.say(game, 'ferryman', 'Another dusk, another last ferry, Sari.', 4);
  }
};

LF.drawItemIcon = function (ctx, item, x, y, game) {
  if (item === 'lantern') {
    LF.drawLantern(ctx, x, y + 2, 0.95, game.flags.lanternLit, game.t);
  } else if (item === 'shell') {
    ctx.save();
    ctx.translate(x, y);
    const g = ctx.createRadialGradient(-6, -8, 3, 0, 0, 26);
    g.addColorStop(0, '#fff3f6');
    g.addColorStop(0.55, '#f6b8c8');
    g.addColorStop(1, '#c96f8e');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.bezierCurveTo(-26, 8, -24, -20, 0, -22);
    ctx.bezierCurveTo(24, -20, 26, 8, 0, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(140,60,90,.7)';
    ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 19);
      ctx.quadraticCurveTo(i * 9, -2, i * 11, -19);
      ctx.stroke();
    }
    ctx.restore();
    LF.sparkle(ctx, x + 16, y - 16, 9, game.t, 1.3);
  } else if (item === 'token') {
    ctx.save();
    ctx.translate(x, y);
    const g = ctx.createRadialGradient(-7, -8, 3, 0, 0, 26);
    g.addColorStop(0, '#ffe9a8');
    g.addColorStop(0.6, '#d9a441');
    g.addColorStop(1, '#9a6c1e');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 23, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7c5514';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#7c5514';
    ctx.beginPath();
    ctx.moveTo(-11, 6);
    ctx.lineTo(11, 6);
    ctx.lineTo(7, 12);
    ctx.lineTo(-7, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-6, -4, 12, 8);
    ctx.fillRect(-1.5, -12, 3, 8);
    ctx.restore();
  } else if (item === 'oil') {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#7a4a21';
    LF.roundedRect(ctx, -13, -6, 26, 30, 6);
    ctx.fill();
    ctx.fillStyle = '#a86a33';
    ctx.fillRect(-13, 6, 26, 5);
    ctx.fillStyle = '#5d3717';
    ctx.fillRect(-5, -20, 10, 15);
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(-7, -25, 14, 7);
    ctx.fillStyle = '#ffe9c4';
    ctx.font = '700 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OIL', 0, 20);
    ctx.restore();
  }
};

LF.drawInventoryStrip = function (ctx, game) {
  const stripY = 636;
  const g = ctx.createLinearGradient(0, stripY, 0, 720);
  g.addColorStop(0, '#2a3352');
  g.addColorStop(1, '#171f38');
  ctx.fillStyle = g;
  ctx.fillRect(0, stripY, 1280, 84);
  ctx.fillStyle = '#d9a441';
  ctx.fillRect(0, stripY, 1280, 3);
  ctx.fillStyle = '#ffe9c4';
  ctx.font = '700 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SARI CARRIES', 26, stripY + 42);
  game.inventory.forEach((item, i) => {
    const x = 190 + i * 150;
    const selected = game.selected === item;
    ctx.fillStyle = selected ? 'rgba(255,196,92,.28)' : 'rgba(255,255,255,.07)';
    LF.roundedRect(ctx, x - 62, stripY + 8, 132, 68, 12);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffc45c' : 'rgba(255,233,196,.35)';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    LF.drawItemIcon(ctx, item, x - 28, stripY + 42, game);
    ctx.fillStyle = '#fff3da';
    ctx.font = '600 15px Georgia, serif';
    ctx.textAlign = 'left';
    const words = LF.ITEMS[item].name.split(' ');
    words.forEach((word, wi) => {
      ctx.fillText(word, x + 2, stripY + 34 + wi * 18 - (words.length - 1) * 9);
    });
  });
  ctx.fillStyle = 'rgba(255,233,196,.75)';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to walk · click a glowing thing to use it · H hides tags', 1254, stripY + 42);
};
