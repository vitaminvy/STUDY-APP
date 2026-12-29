/* RƯƠNG THƯỞNG cuối màn, kèm điểm và phần cần ôn khi Kiểm tra. */
import { ico } from '../art/icons.js';
import { chest } from '../art/props.js';
import { centerOf, confetti } from '../core/fx.js';
import { action, screen } from '../core/nav.js';
import { sfx } from '../core/sound.js';
import { speak } from '../core/speech.js';
import { state, update } from '../core/store.js';
import { esc, me } from '../core/ui.js';
import { modes, skills } from '../data/index.js';

let coin = 0;

screen('win', (el, { skillId, mode, score, weak }) => {
  coin = modes[mode].coin;
  const skill = skills[skillId];
  const notes = {
    hoc: `Mẹo nhớ: ${skill.quick_tip}`,
    thi: weak.length
      ? `Báo cho bố mẹ: cần ôn thêm ${skill.short.toLowerCase()} (${weak.join('; ')})`
      : 'Báo cho bố mẹ: con làm đúng hết rồi',
  };
  const note = notes[mode] ? `<p class="note">${esc(notes[mode])}</p>` : '';
  el.innerHTML = `<div class="rays"></div><div class="mid"><h2>${mode === 'thi' ? `${score} điểm!` : 'Qua màn rồi!'}</h2>
    <button class="chest" data-do="chest" aria-label="Mở rương">${chest()}</button>
    <div id="loot"><button class="big" data-do="chest">Mở rương</button></div>${note}</div>`;
  sfx.win();
  if (mode === 'hoc') speak(skill.quick_tip_audio);
  if (mode === 'thi') speak(`Con được ${score} điểm`);
});

action('chest', () => {
  const box = document.querySelector('.chest');
  if (box.classList.contains('open')) return;
  box.classList.add('open');
  update({ coins: state.coins + coin });
  sfx.win();
  confetti(centerOf(box), 60);
  speak(`Con được ${coin} xu`);
  document.querySelector('#loot').innerHTML = `<p class="gain">${ico.coin}+${coin} xu</p>
    <div class="row"><button class="big" data-do="home">Mua đồ cho ${me().name}</button><button class="big alt" data-do="map">Về bản đồ</button></div>`;
});
