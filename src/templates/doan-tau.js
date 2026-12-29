/* Đoàn tàu: mỗi toa có số quả bằng nhau, dùng cho bảng nhân. */
import { train } from '../art/train.js';
import { calm } from '../core/fx.js';
import { sfx } from '../core/sound.js';
import { speak, hush } from '../core/speech.js';

const onTrack = 'translateX(-50%)';
const drive = ($, frames, easing) => {
  const el = $('#train');
  el.classList.add('move');
  if (!calm)
    el.animate(
      frames.map((transform) => ({ transform })),
      { duration: 900, easing, fill: 'both' },
    );
  return el;
};
const wagons = () => [...document.querySelectorAll('#stage .wag')];

export default {
  layout: 'track',
  hint: 'Đếm quả trên các toa nhé.',
  // Khi Kiểm tra không có tàu để đếm: bé trả lời thẳng để ném sao vào Boss.
  draw: ({ q, mode }) =>
    mode === 'thi'
      ? ''
      : `<div class="rail"></div><div class="train" id="train">${train(q.data, mode === 'hoc')}</div>`,
  start(game) {
    const { mode, mem, $ } = game;
    if (mode === 'thi') return game.choices();
    const el = drive($, ['translateX(-160vw)', onTrack], 'cubic-bezier(.2,.8,.3,1)');
    game.wait(900, () => el.classList.remove('move'));
    if (mode !== 'hoc') return game.choices();
    mem.filled = 0;
    game.ask('Chạm vào toa tàu');
  },
  tap(game, data, el) {
    const { q, mem } = game;
    if (data.tap === 'wagon') return this.fill(game, el);
    if (data.value !== String(q.answer)) return game.bad(el);
    el.classList.add('yes');
    mem.tipping = false;
    game.good(this.reveal(game), el);
  },
  fill(game, el) {
    const { q, mem } = game;
    if (!el.classList.contains('empty')) return;
    el.classList.remove('empty');
    el.removeAttribute('role');
    el.removeAttribute('tabindex');
    mem.filled++;
    const sum = mem.filled * q.data.base;
    // Bé có thể chạm toa theo thứ tự bất kì, số trên toa luôn là tổng đang có.
    el.querySelector('.sum text').textContent = sum;
    el.classList.add('lit');
    sfx.pop(mem.filled);
    speak(sum);
    game.say(`${mem.filled} toa có ${sum} quả.`);
    if (mem.filled < q.data.n) return;
    game.wait(900, () => {
      speak(q.audio_text);
      game.say(`${q.data.base} lấy ${q.data.n} lần.`);
      game.choices();
    });
  },
  tip(game) {
    const { q, mem } = game;
    if (document.querySelector('#stage .wag.empty')) return 'Chạm vào toa đang nháy.';
    if (mem.tipping) return;
    mem.tipping = true;
    const { base, n } = q.data;
    wagons().forEach((el) => el.classList.remove('lit'));
    wagons().forEach((el, i) =>
      game.wait(1500 + i * 700, () => {
        if (!mem.tipping) return;
        el.querySelector('.sum text').textContent = (i + 1) * base;
        el.classList.add('lit');
        sfx.pop(i);
        speak((i + 1) * base);
      }),
    );
    game.wait(1500 + n * 700, () => (mem.tipping = false));
    return `Đếm thêm ${base}: ${Array.from({ length: n }, (_, i) => (i + 1) * base).join(', ')}`;
  },
  tipAudio: ({ q }) => `Đếm thêm ${q.data.base} nhé`,
  reveal: ({ q }) => `${q.data.base} × ${q.data.n} = ${q.data.base * q.data.n}`,
  leave({ mode, $ }) {
    if (mode === 'thi') return;
    hush();
    drive($, [onTrack, 'translateX(160vw)'], 'ease-in');
  },
};
