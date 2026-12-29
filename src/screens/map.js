/* BẢN ĐỒ: các đảo và bảng chọn kĩ năng, chế độ. Đảo tự mở khi có kĩ năng chơi được. */
import { characters } from '../art/characters/index.js';
import { ico } from '../art/icons.js';
import { cloud, isle, palm } from '../art/islands.js';
import { beast } from '../art/monster.js';
import { chest } from '../art/props.js';
import { C, E, G, L, P, S, nest } from '../art/svg.js';
import { toast } from '../core/fx.js';
import { action, go, screen } from '../core/nav.js';
import { sfx } from '../core/sound.js';
import { hush } from '../core/speech.js';
import { state, update } from '../core/store.js';
import { hero, purse, roundButton } from '../core/ui.js';
import { config, landOf, lands, lessonOf, modes, playableOn, skills } from '../data/index.js';

const $ = (selector) => document.querySelector(selector);
const dialog = () => $('#sheet');
let skillId = config.first_skill;

const soundButton = () =>
  roundButton('sound', state.sound ? 'say' : 'mute', state.sound ? 'Tắt âm thanh' : 'Bật âm thanh');

screen('map', (el) => {
  const isles = lands
    .map(({ id, name }) => {
      const locked = !playableOn(id).length;
      return `<button class="isle ${locked ? 'lock' : ''}" data-do="land" data-arg="${id}">
        ${id === landOf(skillId) ? `<span class="go">${hero('mung')}</span>` : ''}
        ${S(240, 200, isle[id]())}<span class="name">${name}</span>
        ${locked ? `<span class="badge">${ico.lock}</span>` : ''}</button>`;
    })
    .join('');
  el.innerHTML = `<div class="world" id="world"><svg id="sea" aria-hidden="true"></svg>
    <div class="cloud" style="top:16%">${cloud}</div>
    <div class="cloud" style="top:52%;animation-delay:-24s;width:110px">${cloud}</div>
    <div class="hud">${purse()}<span class="push"></span>${soundButton()}${roundButton('home', 'paw', 'Đảo Thú Cưng', 'pink')}</div>
    ${isles}</div>`;
  layout();
});

/** Đặt đảo theo màn hình dọc hoặc ngang, rồi vẽ đường nối và sóng biển. */
const layout = () => {
  const world = $('#world');
  if (!world) return;
  const { clientWidth: W, clientHeight: H } = world;
  const wide = innerWidth >= 760 && innerWidth > innerHeight;
  const spots = lands.map((land) => {
    const [x, y] = wide ? land.landscape : land.portrait;
    const button = world.querySelector(`[data-arg="${land.id}"]`);
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    return [(x * W) / 100, (y * H) / 100];
  });

  let path = `M${spots[0]}`;
  for (let i = 1; i < spots.length; i++) {
    const [a, b] = spots[i - 1];
    const [x, y] = spots[i];
    path += wide
      ? `C${(a + x) / 2},${b + 50} ${(a + x) / 2},${y - 50} ${x},${y}`
      : `C${a},${b + 130} ${x},${y - 130} ${x},${y}`;
  }
  let waves = '';
  for (let y = 40; y < H; y += 74)
    for (let x = (y % 148) + 20; x < W; x += 190)
      waves += L(`M${x} ${y}q9 -9 18 0q9 9 18 0`, '#fff', 4, 'opacity=".28"');
  const fish = ([x, y, color]) =>
    G(
      (x * W) / 100,
      (y * H) / 100,
      1,
      P('M0 0Q18 -18 40 0Q18 18 0 0zM4 0L-14 -11V11z', color) + C(29, -3, 3, '#2b2350'),
    );
  const school = wide
    ? [
        [50, 90, '#ff9a1f'],
        [27, 50, '#ffe14d'],
        [93, 42, '#ff7eb0'],
      ]
    : [
        [80, 10, '#ff9a1f'],
        [14, 24, '#ffe14d'],
        [82, 63, '#ff7eb0'],
      ];
  $('#sea').innerHTML =
    waves +
    L(path, '#0a6f93', 16, 'opacity=".35"') +
    L(path, '#fff6cf', 9, 'stroke-dasharray="1 21"') +
    school.map(fish).join('');
};
addEventListener('resize', layout);

const modeArt = {
  hoc: () =>
    S(
      260,
      190,
      E(130, 190, 150, 54, '#4ccb62') +
        palm(222, 172, 1.2) +
        G(48, 2, 0.8, nest(characters[state.character].draw('vui', 'non').replace(/style="[^"]*"/, ''), 200, 226)),
    ),
  on: () =>
    S(260, 190, E(130, 186, 150, 46, '#ffe2a0') + palm(30, 170, 1.1) + G(48, 20, 0.68, nest(chest(), 260, 230))),
  thi: () => S(260, 190, E(130, 184, 150, 42, '#c2417a') + G(38, 4, 0.72, nest(beast(), 260, 250))),
};

const openSheet = () => {
  const land = lands.find((l) => l.id === landOf(skillId));
  const tabs = playableOn(land.id)
    .map(
      (id) =>
        `<button data-do="skill" data-arg="${id}" aria-pressed="${id === skillId}">Bài ${lessonOf(id)}: ${skills[id].short}</button>`,
    )
    .join('');
  const cards = Object.entries(modes)
    .map(
      ([id, m]) =>
        `<button class="mode" data-do="start" data-arg="${id}" style="background:${m.color}">${modeArt[id]()}<b>${m.name}</b><span>${m.place}</span></button>`,
    )
    .join('');
  dialog().innerHTML = `<div class="sheet"><header><h2>${land.name}</h2>${roundButton('close', 'x', 'Đóng')}</header>
    <div class="tabs">${tabs}</div><div class="modes">${cards}</div></div>`;
  if (!dialog().open) dialog().showModal();
};

action('land', (id) => {
  sfx.tap();
  const [first] = playableOn(id);
  if (!first) return toast('Đảo này sắp mở. Mình chơi đảo khác nhé!');
  if (landOf(skillId) !== id) skillId = first;
  openSheet();
});
action('skill', (id) => {
  sfx.tap();
  skillId = id;
  openSheet();
});
action('start', (mode) => {
  sfx.tap();
  dialog().close();
  go('play', { skillId, mode });
});
action('close', () => dialog().close());
action('map', () => go('map'));
action('sound', (_, el) => {
  update({ sound: !state.sound });
  if (!state.sound) hush();
  el.outerHTML = soundButton();
});
