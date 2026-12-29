/* ĐẢO THÚ CƯNG: mua và thay phụ kiện. */
import { ico } from '../art/icons.js';
import { jungle } from '../art/scenes.js';
import { iconWear, wear } from '../art/wear.js';
import { centerOf, confetti, toast } from '../core/fx.js';
import { action, go, screen } from '../core/nav.js';
import { sfx } from '../core/sound.js';
import { state, update } from '../core/store.js';
import { hero, purse, roundButton } from '../core/ui.js';
import { shop } from '../data/index.js';

const item = ({ id, name, cost }) => {
  const owned = state.owned.includes(id);
  const on = state.wear === id;
  return `<button class="item" data-do="buy" data-arg="${id}" aria-pressed="${on}">
    <svg viewBox="${iconWear[id]}" aria-hidden="true">${wear[id]}</svg>${name}
    <em>${owned ? (on ? 'Đang đeo' : 'Đeo') : ico.coin + cost}</em></button>`;
};

screen('home', (el, mood = 'vui') => {
  el.innerHTML = `<div class="scene">${jungle()}
    <div class="hud">${roundButton('map', 'back', 'Về bản đồ')}<span class="push"></span>${purse()}</div>
    <div class="hero" id="hero">${hero(mood)}</div></div>
    <div class="shop">${shop.map(item).join('')}</div>`;
});

action('home', () => go('home'));
action('buy', (id) => {
  const { cost } = shop.find((x) => x.id === id);
  if (state.owned.includes(id)) update({ wear: state.wear === id ? '' : id });
  else if (state.coins < cost) {
    sfx.no();
    return toast(`Còn thiếu ${cost - state.coins} xu. Chơi thêm nhé!`);
  } else update({ coins: state.coins - cost, owned: [...state.owned, id], wear: id });
  go('home', 'mung');
  sfx.ok();
  if (state.wear) confetti(centerOf(document.querySelector('#hero')), 24);
});
