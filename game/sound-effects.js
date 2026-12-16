'use strict';
/* Twin Lanterns — tiny WebAudio sound effects, synthesized live.
   No audio files, no network: every blip is an oscillator envelope. */
const SoundEffects = (() => {
  let audioContext = null;
  let muted = false;

  function ensureContext() {
    if (!audioContext) {
      const Factory = window.AudioContext || window.webkitAudioContext;
      if (!Factory) return null;
      audioContext = new Factory();
    }
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  }

  /* One shaped note: pitch glides from `fromHz` to `toHz`. */
  function playTone(fromHz, toHz, seconds, type, volume, delaySeconds) {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const start = ctx.currentTime + (delaySeconds || 0);
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type || 'sine';
    oscillator.frequency.setValueAtTime(fromHz, start);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, toHz), start + seconds);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.16, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + seconds + 0.05);
  }

  return {
    get muted() { return muted; },
    toggleMuted() {
      muted = !muted;
      if (!muted) this.playClick();
      return muted;
    },
    playClick() { playTone(660, 880, 0.09, 'triangle', 0.1); },
    /* Bright two-note chime, rising with the combo streak. */
    playFound(combo) {
      const base = 620 + Math.min(combo || 0, 6) * 70;
      playTone(base, base * 1.5, 0.16, 'sine', 0.2);
      playTone(base * 1.5, base * 2, 0.22, 'sine', 0.16, 0.09);
      playTone(base * 3, base * 3, 0.12, 'triangle', 0.06, 0.09);
    },
    playMiss() { playTone(220, 130, 0.22, 'sawtooth', 0.07); },
    playHint() {
      playTone(1046, 1046, 0.14, 'sine', 0.14);
      playTone(1318, 1318, 0.14, 'sine', 0.14, 0.13);
      playTone(1568, 1568, 0.24, 'sine', 0.14, 0.26);
    },
    playSceneComplete() {
      [523, 659, 784, 1046].forEach((hz, i) => playTone(hz, hz, 0.34, 'triangle', 0.17, i * 0.13));
    },
    playChampion() {
      [523, 659, 784, 1046, 784, 1046, 1318].forEach((hz, i) =>
        playTone(hz, hz, 0.42, 'triangle', 0.18, i * 0.15));
      playTone(261, 261, 1.1, 'sine', 0.1, 0.9);
      playTone(392, 392, 1.1, 'sine', 0.08, 0.9);
    },
  };
})();
