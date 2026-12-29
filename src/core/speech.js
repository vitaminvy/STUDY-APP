/* Đọc đề tiếng Việt bằng giọng có sẵn của máy (Web Speech API). */
import { state } from './store.js';

const WORDS = [
  [/×/g, ' nhân '],
  [/\+/g, ' cộng '],
  [/−/g, ' trừ '],
  [/=/g, ' bằng '],
  [/\bcm\b/g, 'xăng ti mét'],
  [/\bdm\b/g, 'đề xi mét'],
  [/\bkg\b/g, 'ki lô gam'],
  [/(\d) l\b/g, '$1 lít'],
  [/</g, ' bé hơn '],
  [/>/g, ' lớn hơn '],
];
/** Đổi kí hiệu toán sang chữ để máy đọc đúng. */
export const toSpeech = (text) =>
  WORDS.reduce((t, [sign, word]) => t.replace(sign, word), String(text))
    .replace(/\s+/g, ' ')
    .trim();

let onMissing = () => {};
/** Gọi khi máy có giọng đọc nhưng không có giọng tiếng Việt. */
export const whenVoiceMissing = (fn) => (onMissing = fn);

export const hush = () => globalThis.speechSynthesis?.cancel();

/** Đọc một câu. Promise xong khi đọc hết, bị ngắt, hoặc máy không đọc được. */
export const speak = (text) =>
  new Promise((done) => {
    const synth = globalThis.speechSynthesis;
    if (!state.sound || !synth) return setTimeout(done, 1200);
    const voices = synth.getVoices();
    const voice = voices.find((v) => /^vi/i.test(v.lang));
    if (voices.length && !voice) {
      onMissing();
      return setTimeout(done, 1200);
    }
    synth.cancel();
    const words = toSpeech(text);
    const line = new SpeechSynthesisUtterance(words);
    line.lang = 'vi-VN';
    line.rate = 0.82;
    if (voice) line.voice = voice;
    line.onend = line.onerror = done;
    // Có máy không báo khi đọc xong, nên luôn có giờ chót.
    setTimeout(done, 1200 + words.length * 110);
    synth.speak(line);
  });
