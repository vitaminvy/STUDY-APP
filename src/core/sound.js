/* Tiếng động tạo trực tiếp bằng Web Audio, không cần file âm thanh. */
import { state } from './store.js';

let audio;
const beep = (notes, type = 'triangle') => {
  if (!state.sound || !globalThis.AudioContext) return;
  audio ||= new AudioContext();
  audio.resume();
  for (const [frequency, delay, length = 0.14] of notes) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    const at = audio.currentTime + delay;
    tone.type = type;
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.0001, at);
    volume.gain.exponentialRampToValueAtTime(0.2, at + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, at + length);
    tone.connect(volume).connect(audio.destination);
    tone.start(at);
    tone.stop(at + length + 0.02);
  }
};

export const sfx = {
  ok: () =>
    beep([
      [523, 0],
      [659, 0.09],
      [784, 0.18],
      [1047, 0.27, 0.3],
    ]),
  no: () =>
    beep([
      [240, 0, 0.12],
      [200, 0.1, 0.18],
    ]),
  tap: () => beep([[620, 0, 0.07]]),
  pop: (i) => beep([[440 + i * 90, 0, 0.13]]),
  win: () =>
    beep([
      [523, 0],
      [523, 0.13],
      [784, 0.26],
      [659, 0.4],
      [1047, 0.54, 0.5],
    ]),
  hit: () =>
    beep(
      [
        [180, 0, 0.18],
        [120, 0.08, 0.25],
      ],
      'square',
    ),
};
