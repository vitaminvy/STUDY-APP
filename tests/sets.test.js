import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dynamicRules, landOf, rulesOf, skills, staticOf } from '../src/data/index.js';
import * as sets from '../src/data/sets/index.js';
import { questionKey } from '../src/engine/question-key.js';
import { questionsFor } from '../src/engine/sets.js';
import { shapesIn } from '../src/engine/figures.js';
import { makeRng } from '../src/engine/random.js';

const calculate = (a, sign, b) => (sign === '+' ? a + b : a - b);
const choices = ({ options, answer }, id) => {
  assert.equal(options.length, 4, id);
  assert.equal(new Set(options).size, 4, id);
  assert.ok(options.includes(answer), id);
};

// Tính lại từ các số bé nhìn thấy, độc lập với hàm sinh câu.
const quizAnswer = ({ data: { picture: p }, question_text: text, source_id, id }) => {
  if (source_id) return { 'GIO-001': 60, 'GIO-002': 24, 'KGL-001': '2 kg' }[source_id];
  const [a, b] = (text.match(/\d+/g) ?? []).map(Number);
  switch (p.type) {
    case 'thuoc':
      if (p.lengths) {
        const cm = p.labels.map((x) => parseInt(x) * (x.endsWith('dm') ? 10 : 1));
        assert.deepEqual(cm, p.lengths, id);
        return p.labels[cm.indexOf(Math.max(...cm))];
      }
      return p.sign ? calculate(a, p.sign, b) : a * 10 + b;
    case 'can_dia':
      return `${p.weights.reduce((sum, w) => sum + w)} kg`;
    case 'do_vat':
      return `${calculate(a, p.sign, b)} ${p.labels[0].split(' ')[1]}`;
    case 'gio_ngay':
      return a - 12;
    case 'que_tinh':
      return p.tens * 10 + p.units;
    case 'the_chu':
      if (p.cards.length === 2) return parseInt(p.cards[1]) * 10 + parseInt(p.cards[0]);
      if (text.includes('giờ')) return a + 12;
      if (b) {
        assert.equal(b - a, 2, id);
        return a + 1;
      }
      return (Math.floor(a / 10) + 1) * 10;
    default:
      assert.fail(id);
  }
};

const answerFor = (q) => {
  const { id, data: d } = q;
  switch (q.game_template) {
    case 'TRAC_NGHIEM':
      return quizAnswer(q);
    case 'DAT_TINH_DOC':
      return calculate(d.a, d.sign, d.b);
    case 'SO_DO_DOAN_THANG':
      return d.less ? d.a - d.d : d.a + d.d;
    case 'CAU_THUOC':
      return d.toDm ? d.n : d.n * 10;
    case 'CAN_DIA':
      return parseInt(q.audio_text.match(/\d+/)[0]);
    case 'DONG_HO':
      return d.minute ? `${d.hour} giờ ${d.minute} phút` : `${d.hour} giờ`;
    case 'XEM_LICH':
      return d.day + d.move;
    case 'XEP_THU_TU':
      return [...d.numbers].sort((a, b) => (d.down ? b - a : a - b));
    case 'MUI_TEN':
      return d.steps.reduce((value, step) => {
        const answer = calculate(value, step.sign, step.n);
        assert.equal(step.result, answer, id);
        choices({ answer, options: step.options }, id);
        return answer;
      }, d.start);
    case 'DEM_HINH':
      if (d.items) return d.items.filter((item) => item.kind === d.target).length;
      return shapesIn(d.figure)[q.question_text.includes('tam giác') ? 'tam_giac' : 'tu_giac'].length;
    case 'DIEM_THANG_HANG': {
      const lines = [];
      for (let odd = 0; odd < 4; odd++) {
        const trio = [0, 1, 2, 3].filter((i) => i !== odd);
        const [[x, y], [u, v], [a, b]] = trio.map((i) => d.points[i]);
        if (Math.abs((u - x) * (b - y) - (v - y) * (a - x)) < 0.001) lines.push(trio);
      }
      assert.equal(lines.length, 1, id);
      return lines[0];
    }
    default:
      assert.fail(id);
  }
};

// Bỏ thứ tự câu và nút, vẫn so cả đề, lời đọc, tranh, đáp án và từng bước.
const normalize = (list) =>
  structuredClone(list)
    .map((q) => {
      q.options?.sort();
      for (const step of q.data.steps ?? []) step.options.sort();
      return q;
    })
    .sort((a, b) => a.id.localeCompare(b.id));

const ids = dynamicRules.map((r) => r.skill_id).filter((id) => landOf(id, 1));
test('chỉ tạo đề cho các kĩ năng học kì 1, Học và Boss vẫn tự sinh', () => {
  assert.deepEqual(Object.keys(sets).sort(), [...ids].sort());
  for (const [id, mode, n] of [
    ['BO1', 'thi', 10],
    ['T2_BANG_NHAN_2', 'on', 5],
    ['T2_BANG_NHAN_5', 'thi', 10],
    ...ids.map((id) => [id, 'hoc', 3]),
  ]) {
    const list = questionsFor(id, mode);
    assert.equal(list.length, n);
    assert.ok(list.every((q) => !q.id));
  }
});

for (const id of ids)
  test(`${id}: 4 đề, 40 câu khác nhau, đáp án đúng, chơi lại giữ nguyên câu`, () => {
    const bank = sets[id];
    assert.equal(bank.length, 4);
    assert.equal(new Set(bank.flat().map(questionKey)).size, 40);
    assert.deepEqual(
      bank
        .flat()
        .map((q) => q.source_id)
        .filter(Boolean)
        .sort(),
      staticOf(id)
        .map((item) => item.id)
        .sort(),
    );
    for (const [i, list] of bank.entries()) {
      const number = i + 1;
      assert.equal(list.length, 10);
      const original = structuredClone(list);
      for (const [j, q] of list.entries()) {
        assert.equal(q.id, `${id}-D${number}-${String(j + 1).padStart(2, '0')}`);
        assert.equal(q.skill_id, id);
        assert.ok(
          q.audio_text && q.question_text && q.label && skills[id].allowed_games.includes(q.game_template),
          q.id,
        );
        if (q.options) choices(q, q.id);
        assert.deepEqual(q.answer, answerFor(q), q.id);
        if (q.data.numbers) assert.equal(q.data.numbers.length, number <= 2 ? 4 : 5);
      }
      for (const mode of ['on', 'thi']) {
        assert.equal(rulesOf(id, mode).count, 10);
        const a = questionsFor(
          id,
          mode,
          number,
          makeRng(() => 0),
        );
        const b = questionsFor(
          id,
          mode,
          number,
          makeRng(() => 0.999),
        );
        assert.notDeepEqual(
          a.map((q) => q.id),
          b.map((q) => q.id),
        );
        assert.deepEqual(normalize(a), normalize(original));
        assert.deepEqual(normalize(b), normalize(original));
        assert.deepEqual(list, original);
      }
    }
  });
