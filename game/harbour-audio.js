// Procedural harbour audio: tide bell, water, pickups and dialogue blips,
// all synthesised with WebAudio so the game needs no sound files.
window.LF = window.LF || {};

LF.audio = { ctx: null };

LF.wakeAudio = function () {
  if (!LF.audio.ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) LF.audio.ctx = new AC();
  }
  if (LF.audio.ctx && LF.audio.ctx.state === 'suspended') LF.audio.ctx.resume();
};

LF.tone = function (freq, dur, type, gain, slideTo) {
  const ctx = LF.audio.ctx;
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
  amp.gain.setValueAtTime(gain || 0.12, ctx.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
  osc.connect(amp).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
};

LF.soundPickup = function () {
  LF.tone(880, 0.14, 'triangle', 0.14, 1320);
};

LF.soundTrade = function () {
  LF.tone(660, 0.12, 'triangle', 0.13);
  setTimeout(() => LF.tone(990, 0.18, 'triangle', 0.13), 90);
};

LF.soundBell = function () {
  LF.tone(523, 1.6, 'sine', 0.22);
  LF.tone(784, 1.1, 'sine', 0.1);
  LF.tone(1046, 0.7, 'sine', 0.05);
};

LF.soundLanternLit = function () {
  LF.tone(392, 0.5, 'sine', 0.1, 587);
  setTimeout(() => LF.tone(784, 0.7, 'sine', 0.09), 160);
};

LF.soundDialogue = function () {
  LF.tone(520, 0.07, 'square', 0.035, 640);
};

LF.soundSplash = function () {
  LF.tone(220, 0.35, 'sine', 0.08, 90);
};

LF.soundFootstep = function () {
  LF.tone(140, 0.06, 'triangle', 0.045, 90);
};
