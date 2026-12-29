/* MÀN CHƠI: dựng sân, đưa từng câu vào đúng khuôn, xử lí đúng, sai, mẹo, đồng hồ. Không chứa luật riêng của bài nào. */
import { ico } from '../art/icons.js';
import { beast } from '../art/monster.js';
import { jungle, lava } from '../art/scenes.js';
import { centerOf, confetti, fly, shake, starSvg, toast } from '../core/fx.js';
import { action, go, screen, wait, whileHere } from '../core/nav.js';
import { sfx } from '../core/sound.js';
import { speak } from '../core/speech.js';
import { saveResult } from '../core/store.js';
import { esc, hero, purse, roundButton } from '../core/ui.js';
import { landOf, modes, skills } from '../data/index.js';
import { buildQuestions } from '../engine/questions.js';
import { createSession } from '../engine/session.js';
import { templates } from '../templates/index.js';

const $ = (selector) => document.querySelector(selector);
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

let session;
let template;
let game; // bối cảnh của câu hiện tại, đưa cho khuôn game

/* ---------- Những việc khuôn game được phép nhờ ---------- */
const mood = (face, text) => {
  $('#hero').innerHTML = hero(face);
  $('#say').textContent = text;
};
const dock = (html, extra = '') => {
  $('#dock').className = `dock ${extra}`;
  $('#dock').innerHTML = html;
};
const answerButton = (tap, small) => (value) =>
  `<button class="ans ${small ? 'sm' : ''}" data-tap="${tap}" data-value="${esc(value)}">${esc(value)}</button>`;

const makeGame = (q, mode) => ({
  q,
  mode,
  $,
  /** Hẹn giờ trong phạm vi câu này: sang câu khác thì tự bỏ. */
  wait(ms, fn) {
    wait(ms, () => this === game && fn());
  },
  dock,
  mem: {}, // chỗ khuôn game ghi nhớ trong một câu
  busy: false,
  good,
  bad,
  say: (text) => ($('#say').textContent = text),
  ask: (text) => dock(`<div class="ask">${esc(text)}</div>`, 'low'),
  choices: () => dock(q.options.map(answerButton('answer', typeof q.answer === 'string')).join('')),
  keypad: () => dock([1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(answerButton('digit')).join(''), 'pad'),
});

/* ---------- Đúng, sai, mẹo ---------- */
const hitBoss = () => {
  const boss = $('#boss');
  const paint = (face) => (boss.querySelector('.body').innerHTML = beast(face));
  fly(starSvg, 64, centerOf($('#hero')), centerOf(boss), {
    ms: 620,
    arc: 140,
    done: whileHere(() => {
      sfx.hit();
      paint('dau');
      boss.classList.add('hit');
      [...boss.querySelectorAll('.hp i:not(.off)')].pop()?.classList.add('off');
      confetti(centerOf(boss), 14);
    }),
  });
  wait(1500, () => {
    boss.classList.remove('hit');
    paint('');
  });
};

/** Đợi đọc xong rồi mới sang câu, nhưng không bắt bé chờ quá lâu. */
const leaveAfter = (least, talking) => {
  const next = whileHere(step);
  Promise.all([pause(least), Promise.race([talking, pause(4500)])]).then(next);
};

function good(text, el) {
  if (game.busy) return;
  game.busy = true;
  session.markRight();
  mood('mung', text);
  sfx.ok();
  confetti(centerOf(el), 18);
  if (game.mode === 'thi') hitBoss();
  else {
    $('#hero').classList.add('cheer');
    for (let i = 0; i < 4; i++) fly(starSvg, 30, centerOf(el), centerOf($('.steps')), { delay: i * 80, ms: 700 });
  }
  leaveAfter(2000, speak(`Đúng rồi! ${text}`));
}

function bad(el) {
  if (game.busy) return;
  sfx.no();
  shake(el);
  session.markWrong();
  if (game.mode === 'thi') {
    game.busy = true;
    const text = template.reveal(game);
    mood('nghi', `Quái né mất! ${text}`);
    return leaveAfter(2400, speak(text));
  }
  if (el.dataset.tap && el.matches('.ans') && el.dataset.tap !== 'digit') el.classList.add('no');
  tip();
}

const tip = () => {
  if (!modes[game.mode].tip || game.busy) return;
  const text = template.tip(game);
  if (!text) return; // mẹo đang chạy dở
  mood('nghi', text);
  speak(template.tipAudio?.(game) || text);
};

/* ---------- Dòng chảy của lượt chơi ---------- */
const bar = () => {
  const s = session.state;
  const steps = $('.steps');
  steps.querySelector('i').style.width = `${(s.index / s.list.length) * 100}%`;
  const clock = `${Math.floor(s.secondsLeft / 60)}:${String(s.secondsLeft % 60).padStart(2, '0')}`;
  const place = `${Math.min(s.index + 1, s.list.length)} / ${s.list.length}`;
  steps.querySelector('b').textContent = game.mode === 'thi' ? clock : s.redo ? 'Phục thù' : place;
};

/** Tô nổi từ khóa trong đề. */
const highlight = (q) =>
  q.keywords_highlight.reduce(
    (html, word) => html.replace(esc(word), `<mark>${esc(word)}</mark>`),
    esc(q.question_text),
  );

const present = () => {
  const { mode } = game;
  const q = session.current;
  game = makeGame(q, mode);
  bar();
  $('#sign').className = `sign ${q.big ? '' : 'long'}`;
  $('#sign').innerHTML = `${roundButton('read', 'say', 'Nghe đọc đề')}<span>${highlight(q)}</span>`;
  $('#hero').classList.remove('cheer');
  $('#stage').innerHTML = template.draw(game);
  template.start(game);

  const lesson = mode === 'hoc' && skills[q.skill_id].lesson_script[session.state.index];
  const hint = mode === 'thi' ? 'Ném sao vào Quái Quên!' : template.hint;
  mood('vui', lesson || (session.state.redo ? 'Làm lại là nhớ ngay!' : hint));
  const talking = speak(lesson ? `${lesson} ${q.audio_text}` : q.audio_text);
  if (!lesson) return;
  // Chế độ Học tự diễn mẹo sau khi đọc xong, trừ khi bé đã bắt tay vào làm.
  const thisGame = game;
  Promise.all([talking, pause(2200)]).then(
    whileHere(() => {
      if (thisGame === game && !game.touched) tip();
    }),
  );
};

function step() {
  template.leave?.(game);
  wait(template.leave && game.mode !== 'thi' ? 800 : 0, () => {
    const next = session.advance();
    if (next === 'done') return finish();
    if (next === 'redo') toast('Vòng Phục thù! Sửa câu sai để mở rương.');
    present();
  });
}

const finish = () => {
  const { right, total, wrong } = session.state;
  const { skill_id } = session.state.list[0];
  const weak = [...new Set(wrong.map((q) => q.label))];
  saveResult(skill_id, game.mode, { right, total, wrong: weak });
  go('win', { skillId: skill_id, mode: game.mode, score: session.score, weak });
};

screen('play', (el, { skillId, mode }) => {
  const exam = mode === 'thi';
  const questions = buildQuestions(skillId, mode, modes[mode].count);
  session = createSession(modes[mode], questions);
  template = templates[questions[0].game_template];
  game = makeGame(questions[0], mode);
  const track = template.layout === 'track';

  const boss = `<div class="boss ${track ? '' : 'mini'}" id="boss"><div class="hp">${'<i></i>'.repeat(questions.length)}</div><div class="body">${beast()}</div></div>`;
  el.innerHTML = `<div class="scene" id="scene">
    ${exam ? lava() : jungle(landOf(skillId))}
    <div class="hud">${roundButton('map', 'x', 'Về bản đồ')}<div class="steps"><i></i><b></b></div>${purse()}</div>
    <div class="col ${track ? 'track' : ''}"><div class="sign" id="sign"></div><div id="stage"></div></div>
    ${exam ? boss : roundButton('tip', 'bulb', 'Mẹo nhớ', 'tip')}
    <div class="hero" id="hero"></div><div class="say" id="say" aria-live="polite"></div>
  </div><div class="dock" id="dock"></div>`;

  if (exam) {
    const tick = whileHere(() => {
      const over = session.tick();
      bar();
      if (!over) return true;
      toast('Hết giờ rồi, mình xem kết quả nhé!');
      finish();
    });
    const timer = setInterval(() => tick() || clearInterval(timer), 1000);
  }
  present();
});

action('tip', tip);
action('read', () => speak(game.q.audio_text));

// Chỉ có khi chạy `npm run dev`, để bài kiểm thử tự chơi biết đáp án.
if (import.meta.env.DEV) window.__game = () => game;

/** Mọi thao tác trên sân và khu nút đều đi qua đây rồi mới tới khuôn game. */
export const listenTaps = () =>
  document.getElementById('play').addEventListener('click', (e) => {
    const el = e.target.closest('[data-tap]');
    if (!el || game.busy || el.classList.contains('no')) return;
    game.touched = true;
    template.tap(game, el.dataset, el);
  });
