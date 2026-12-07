// Ferryman dialogue: Pak Darma asks Sari a question early on, remembers
// her answer all evening, and brings it up again on the ferry deck.
window.LF = window.LF || {};

LF.talkToFerryman = function (game) {
  const f = game.flags;
  LF.soundDialogue();
  if (game.scene === 'ferry') {
    LF.say(game, 'ferryman', LF.ferrymanEndingLine(game), 8);
    return;
  }
  if (!f.choice) {
    f.talkedToFerryman = true;
    game.dialogue = {
      speaker: 'Pak Darma, the ferryman',
      line: 'Dark comes fast, Sari. Will the last ferry sail tonight?',
      choices: [
        {
          text: '"I promise — lantern lit and bell rung, Pak."',
          apply: function (g) {
            g.flags.choice = 'promise';
            LF.say(g, 'ferryman', 'A promise from the lantern keeper. I will hold you to it!', 5);
          },
        },
        {
          text: '"Only if the crab stops hoarding tokens."',
          apply: function (g) {
            g.flags.choice = 'joke';
            LF.say(g, 'ferryman', 'Ha! That crab owes me three fares and a button.', 5);
          },
        },
      ],
    };
  } else if (f.lanternLit) {
    LF.say(game, 'ferryman', 'The light is up! Three rings of the tide bell now.', 4.5);
  } else if (f.choice === 'promise') {
    LF.say(game, 'ferryman', 'You promised, remember. Lantern first, then the bell.', 4.5);
  } else {
    LF.say(game, 'ferryman', 'Still negotiating with that crab, Sari?', 4.5);
  }
};

LF.ferrymanEndingLine = function (game) {
  if (game.flags.choice === 'joke') {
    return 'You told the crab joke, and still the ferry sails. Fine work, Sari!';
  }
  return 'You promised — and the last ferry sails. Thank you, Sari.';
};

LF.drawDialogueChoices = function (ctx, game) {
  if (!game.dialogue) return;
  const d = game.dialogue;
  const boxY = 436;
  ctx.fillStyle = 'rgba(18,24,46,.92)';
  LF.roundedRect(ctx, 190, boxY, 900, 186, 18);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#ffc45c';
  ctx.font = '700 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(d.speaker.toUpperCase(), 228, boxY + 38);
  ctx.fillStyle = '#fff6e3';
  ctx.font = '600 25px Georgia, serif';
  ctx.fillText(d.line, 228, boxY + 72);
  d.choices.forEach((choice, i) => {
    const y = boxY + 122 + i * 44;
    const hovered = game.mouse.x > 218 && game.mouse.x < 1062 &&
      game.mouse.y > y - 24 && game.mouse.y < y + 12;
    ctx.fillStyle = hovered ? 'rgba(255,196,92,.30)' : 'rgba(255,255,255,.06)';
    LF.roundedRect(ctx, 218, y - 25, 844, 36, 10);
    ctx.fill();
    ctx.fillStyle = hovered ? '#ffe9a8' : '#ffe9c4';
    ctx.font = '600 21px Georgia, serif';
    ctx.fillText((i + 1) + '.  ' + choice.text, 236, y);
  });
};

LF.chooseDialogue = function (game, index) {
  if (!game.dialogue) return false;
  const choice = game.dialogue.choices[index];
  if (!choice) return false;
  game.dialogue = null;
  LF.soundDialogue();
  choice.apply(game);
  return true;
};
