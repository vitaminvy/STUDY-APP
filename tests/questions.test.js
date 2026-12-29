import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dynamicRules, exams, figures, landOf, modes, skills } from '../src/data/index.js';
import { buildQuestions } from '../src/engine/questions.js';
import { generators } from '../src/generators/index.js';
import { shapesIn } from '../src/engine/figures.js';
import { makeRng } from '../src/engine/random.js';

const rng = makeRng();
const ROUNDS = 200;

// Không tính việc xáo các đáp án hoặc lật hình ghép là câu mới.
const questionKey = (q) => {
  if (q.data.id) return q.data.id;
  if (q.data.picture?.lengths) return [...q.options].sort().join();
  if (q.data.items || q.data.points) return JSON.stringify(q.data);
  return q.question_text + q.label;
};

for (const count of [10, 20, 30, 40]) {
  test(`học kì 1: Ôn và Kiểm tra đủ ${count} câu khác nhau ở từng kĩ năng`, () => {
    const semesterOne = dynamicRules.filter(({ skill_id }) => landOf(skill_id, 1));
    for (const { skill_id: id } of semesterOne)
      for (const mode of ['on', 'thi']) {
        const questions = buildQuestions(id, mode, count);
        const context = `${id} ${mode} ${count}`;
        assert.equal(questions.length, count, context);
        assert.equal(new Set(questions.map(questionKey)).size, count, context);
        for (const q of questions) {
          assert.ok(q.audio_text && q.label && skills[id].allowed_games.includes(q.game_template), context);
          if (q.options) {
            assert.equal(new Set(q.options).size, 4, context);
            assert.ok(q.options.includes(q.answer), context);
          }
        }
        if (id === 'T2_DEM_HINH_PHANG') {
          const joined = questions.filter((q) => q.data.figure);
          assert.equal(joined.length, count / 2, context);
          assert.equal(new Set(joined.map((q) => q.data.id)).size, count / 2, context);
          for (const q of joined) assert.ok(q.answer > 0 && q.answer === q.data.shapes.length);
        }
      }
  });
}

test('đổi độ dài: Học qua cầu, Ôn và Kiểm tra có đủ các dạng và đơn vị đúng', () => {
  const id = 'T2_DOI_DON_VI_DO_DAI';
  assert.ok(buildQuestions(id, 'hoc', modes.hoc.count).every((q) => q.game_template === 'CAU_THUOC'));
  for (const mode of ['on', 'thi']) {
    const types = new Set();
    for (const q of buildQuestions(id, mode, 40)) {
      const { n, toDm, picture } = q.data;
      assert.ok(q.options.every((o) => parseInt(o) > 0 && parseInt(o) <= 100));
      if (q.game_template === 'CAU_THUOC') {
        types.add('cầu');
        assert.ok(n >= 1 && n <= 5);
        assert.equal(q.answer, toDm ? n : n * 10);
        continue;
      }
      assert.equal(q.game_template, 'TRAC_NGHIEM');
      assert.ok(q.tip && picture.type === 'thuoc');
      if (picture.lengths) {
        types.add('so sánh');
        const cm = q.options.map((s) => parseInt(s) * (s.endsWith('dm') ? 10 : 1));
        assert.equal(new Set(cm).size, 4);
        assert.deepEqual(picture.lengths, cm);
        assert.equal(q.answer, q.options[cm.indexOf(Math.max(...cm))]);
      } else if (picture.sign) {
        const { a, b, sign, unit } = picture;
        types.add(sign);
        assert.equal(q.question_text, `${a} ${unit} ${sign} ${b} ${unit} = ? ${unit}`);
        assert.equal(q.answer, sign === '+' ? a + b : a - b);
      } else {
        types.add('hai đơn vị');
        assert.equal(q.answer, picture.dm * 10 + picture.cm);
      }
    }
    assert.deepEqual(types, new Set(['cầu', 'so sánh', 'hai đơn vị', '+', '−']));
  }
});

test('mọi kĩ năng, mọi chế độ: đủ số câu, không lặp câu, có chữ để đọc', () => {
  for (const { skill_id } of dynamicRules)
    for (const [mode, { count }] of Object.entries(modes))
      for (let i = 0; i < ROUNDS; i++) {
        const list = buildQuestions(skill_id, mode, count);
        assert.equal(list.length, count);
        const keys = list.map((q) => q.question_text + q.label + JSON.stringify(q.data));
        assert.equal(new Set(keys).size, count, `${skill_id} ${mode} bị lặp câu`);
        for (const q of list) {
          assert.ok(q.audio_text && q.label && q.game_template);
          if (!q.options) continue;
          assert.equal(new Set(q.options).size, 4);
          assert.ok(q.options.includes(q.answer));
          assert.ok(q.options.every((o) => typeof o === 'string' || o > 0));
        }
      }
});

const many = (name, check, modeList = ['on']) => {
  const { params } = dynamicRules.find((r) => r.generator === name);
  for (const mode of modeList)
    for (let i = 0; i < ROUNDS; i++) generators[name](params, 5, { mode, rng }).forEach(check);
};

test('cộng có nhớ: đơn vị luôn đủ 10, tổng không quá 99', () =>
  many('cong_co_nho_100', ({ data: { a, b }, answer }) => {
    assert.ok((a % 10) + (b % 10) >= 10 && answer < 100 && a > 9 && b > 9);
    assert.equal(answer, a + b);
  }));

test('trừ có nhớ: đơn vị luôn phải mượn, hiệu còn hàng chục', () =>
  many('tru_co_nho_100', ({ data: { a, b }, answer }) => {
    assert.ok(a % 10 < b % 10 && a < 100 && b > 9 && answer > 9);
    assert.equal(answer, a - b);
  }));

test('lịch: đáp án nằm trong tháng, hôm qua và ngày mai cùng hàng với hôm nay', () =>
  many('lich', ({ data: { day, move, offset }, answer }) => {
    assert.ok(answer >= 1 && answer <= 31);
    const row = (d) => Math.floor((d - 1 + offset) / 7);
    if (Math.abs(move) === 1) assert.equal(row(answer), row(day));
  }));

test('ba điểm: chỉ đúng một bộ ba thẳng hàng', () =>
  many('ba_diem', ({ data: { points }, answer }) => {
    const height = ([a, b, c]) => {
      const [p, q, r] = [a, b, c].map((i) => points[i]);
      const area = Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]));
      const side = Math.max(
        Math.hypot(q[0] - p[0], q[1] - p[1]),
        Math.hypot(r[0] - p[0], r[1] - p[1]),
        Math.hypot(r[0] - q[0], r[1] - q[1]),
      );
      return area / side;
    };
    for (const trio of [
      [0, 1, 2],
      [0, 1, 3],
      [0, 2, 3],
      [1, 2, 3],
    ]) {
      const right = trio.every((i) => answer.includes(i));
      assert.ok(right ? height(trio) < 0.01 : height(trio) > 15, `${trio}: ${height(trio)}`);
    }
    for (const [x, y] of points) assert.ok(x >= 30 && x <= 370 && y >= 30 && y <= 300);
  }));

const ALL = Object.keys(modes);

test('số đến 100: xếp đúng thứ tự, chỉ một đáp án đúng', () =>
  many(
    'so_den_100',
    ({ game_template, answer, options, question_text, data }) => {
      if (game_template === 'XEP_THU_TU') {
        const sorted = [...data.numbers].sort((a, b) => (data.down ? b - a : a - b));
        assert.deepEqual(answer, sorted);
        assert.notDeepEqual(data.numbers, sorted);
        assert.equal(new Set(answer).size, answer.length);
        return;
      }
      const [low, high] = (question_text.match(/\d+/g) || []).map(Number);
      if (high)
        assert.deepEqual(
          options.filter((o) => o > low && o < high),
          [answer],
        );
      else if (low) assert.ok(answer % 10 === 0 && answer > low && answer - low < 10);
      else if (data.picture.type === 'que_tinh') assert.equal(answer, data.picture.tens * 10 + data.picture.units);
    },
    ALL,
  ));

test('tính hai bước: từng bước đúng, luôn trong phạm vi 100, đủ 4 lựa chọn', () =>
  many(
    'hai_buoc',
    ({ answer, data: { start, steps } }) => {
      let now = start;
      for (const { sign, n, result, options } of steps) {
        now = sign === '+' ? now + n : now - n;
        assert.equal(result, now);
        assert.ok(now > 0 && now <= 100);
        assert.ok(new Set(options).size === 4 && options.includes(now) && options.every((o) => o > 0));
      }
      assert.equal(answer, now);
    },
    ALL,
  ));

test('xem giờ: đủ 4 lựa chọn khác nhau, đổi giờ chiều tối đúng', () =>
  many(
    'xem_gio',
    ({ answer, options, label, data: { hour, minute, set } }) => {
      if (hour === undefined) {
        const [day, evening] = label.match(/\d+/g).map(Number);
        assert.equal(day - 12, evening);
        assert.ok([day, evening].includes(answer));
      } else {
        assert.equal(answer, minute ? `${hour} giờ ${minute} phút` : `${hour} giờ`);
        assert.ok([0, 15, 30].includes(minute));
      }
      if (!set) assert.equal(new Set(options).size, 4);
    },
    ALL,
  ));

test('kg và lít: cân nặng, phép tính đúng', () =>
  many(
    'kg_lit',
    ({ answer, data: { picture } }) => {
      if (!picture) return assert.ok(answer >= 6 && answer <= 19);
      const value = parseInt(answer);
      if (picture.type === 'can_dia')
        return assert.equal(
          value,
          picture.weights.reduce((a, b) => a + b),
        );
      const [a, b] = picture.labels.map((x) => parseInt(x));
      assert.equal(value, picture.sign === '+' ? a + b : a - b);
      assert.ok(a <= 100 && value > 0 && value <= 100);
    },
    ALL,
  ));

// Số hình đã đếm tay trên giấy, để kiểm lại hàm tự đếm: [tam giác, tứ giác].
const COUNTED = {
  tam_giac_chia_2: [3, 0],
  tam_giac_chia_3: [6, 0],
  tam_giac_cat_ngang: [2, 1],
  tam_giac_4_phan: [6, 3],
  chu_nhat_cheo: [2, 1],
  chu_nhat_2: [0, 3],
  chu_nhat_3: [0, 6],
  chu_nhat_4_o: [0, 9],
  hinh_thang_2: [1, 2],
  hinh_thang_3: [1, 5],
  mai_nha: [3, 1],
  canh_dieu: [4, 1],
  thuyen_buom: [2, 1],
  phong_bi: [3, 3],
  tam_giac_ba_tang: [3, 3],
  binh_hanh_cheo: [4, 2],
  luc_giac_quat: [4, 3],
  nha_hai_gian: [1, 3],
  bac_thang: [0, 5],
  bat_giac: [0, 3],
  binh_hanh_hai_phan: [0, 3],
  dong_ho_cat: [0, 2],
  hinh_thang_xoe: [3, 3],
  cay_cau: [2, 4],
  cua_so: [0, 5],
};
test('đếm hình: số hình ghép đúng như đếm tay, hình rời đúng số lượng', () => {
  for (const [id, figure] of Object.entries(figures)) {
    const { tam_giac, tu_giac } = shapesIn(figure);
    assert.deepEqual([tam_giac.length, tu_giac.length], COUNTED[id], id);
  }
  many(
    'dem_hinh',
    ({ answer, data: { items, target, shapes } }) =>
      assert.equal(answer, items ? items.filter((x) => x.kind === target).length : shapes.length),
    ALL,
  );
});

test('trận Boss: đúng số câu của từng kĩ năng, không lặp câu', () => {
  for (const [id, { count, parts }] of Object.entries(exams))
    for (let i = 0; i < ROUNDS; i++) {
      const list = buildQuestions(id, 'thi', count);
      assert.equal(list.length, count);
      for (const [skillId, n] of Object.entries(parts))
        assert.equal(list.filter((q) => q.skill_id === skillId).length, n);
      assert.equal(new Set(list.map((q) => q.question_text + q.label + JSON.stringify(q.data))).size, count);
    }
});
