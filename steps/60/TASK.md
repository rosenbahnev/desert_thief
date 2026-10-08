# Step 60: Sound effect synth

**Goal:** Retro sound effects generated in code with the Web Audio API, so no sound files and no
copyright problems.

**Edit:** `public/src/sfx.js`

## Instructions
Create `public/src/sfx.js`:
```js
export const SOUNDS = {
  jump: { type: 'square', freq: 520, to: 880, dur: 0.12, vol: 0.15 },
  swing: { type: 'sawtooth', freq: 300, to: 120, dur: 0.08, vol: 0.12 },
  throw: { type: 'triangle', freq: 600, to: 300, dur: 0.1, vol: 0.2 },
  hit: { type: 'square', freq: 200, to: 60, dur: 0.12, vol: 0.2 },
  pickup: { type: 'triangle', freq: 880, to: 1760, dur: 0.1, vol: 0.2 },
  hurt: { type: 'sawtooth', freq: 400, to: 100, dur: 0.25, vol: 0.2 },
  boss: { type: 'square', freq: 110, to: 55, dur: 0.6, vol: 0.2 },
  win: { type: 'triangle', freq: 523, to: 1046, dur: 0.6, vol: 0.2 },
};

// AudioCtor is window.AudioContext in the browser (tests pass a fake).
// Browsers only allow audio after a user action, so unlock() is called on the first key press.
export function createSfx(AudioCtor) {
  const sfx = {
    ctx: null,
    muted: false,
    unlock() {
      if (!AudioCtor) return;
      if (!sfx.ctx) sfx.ctx = new AudioCtor();
      if (sfx.ctx.resume) sfx.ctx.resume();
    },
    toggleMute() {
      sfx.muted = !sfx.muted;
    },
    play(name) {
      const s = SOUNDS[name];
      if (sfx.muted || !sfx.ctx || !s) return false;
      const t = sfx.ctx.currentTime;
      const osc = sfx.ctx.createOscillator();
      const gain = sfx.ctx.createGain();
      osc.type = s.type;
      osc.frequency.setValueAtTime(s.freq, t);
      osc.frequency.exponentialRampToValueAtTime(s.to, t + s.dur);
      gain.gain.setValueAtTime(s.vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + s.dur);
      osc.connect(gain).connect(sfx.ctx.destination);
      osc.start(t);
      osc.stop(t + s.dur);
      return true;
    },
  };
  return sfx;
}
```

## Check
`npm test` passes.

## Done
Tick step 60 in STATUS.md and commit: `Step 60: Sound effects`.
