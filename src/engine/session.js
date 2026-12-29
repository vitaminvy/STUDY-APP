/* Luật của một lượt chơi, không đụng tới giao diện: thứ tự câu, câu sai, vòng Phục thù, điểm, đồng hồ. */
export const createSession = (mode, questions) => {
  const s = {
    list: questions,
    index: 0,
    total: questions.length,
    right: 0,
    wrong: [],
    bySkill: {}, // kết quả riêng của từng kĩ năng, chỉ tính câu đã trả lời
    redo: false,
    missed: false,
    secondsLeft: (mode.minutes || 0) * 60,
  };
  const tally = (right) => {
    const { skill_id, label } = s.list[s.index];
    const mine = (s.bySkill[skill_id] ??= { right: 0, total: 0, wrong: [] });
    mine.total++;
    if (right) mine.right++;
    else mine.wrong.push(label);
  };
  return {
    state: s,
    get current() {
      return s.list[s.index];
    },
    /** Chỉ lưu mã câu và thứ tự lựa chọn. Nội dung câu luôn lấy từ bộ đề. */
    snapshot() {
      return {
        order: questions.map(({ id, options, data }) => ({
          id,
          options,
          steps: data.steps?.map((step) => step.options),
        })),
        index: s.index,
        right: s.right,
        wrong: s.wrong.map((q) => q.id),
        missed: s.missed,
        redo: s.redo,
      };
    },
    /** Sai không trừ điểm: chỉ ghi lại câu để làm lại và để báo phụ huynh. */
    markWrong() {
      if (!s.missed && !s.redo) {
        s.wrong.push(s.list[s.index]);
        tally(false);
      }
      s.missed = true;
    },
    /** Chỉ tính là đúng khi đúng ngay lần đầu, không tính vòng Phục thù. */
    markRight() {
      if (!s.missed && !s.redo) {
        s.right++;
        tally(true);
      }
    },
    /** Sang câu sau. Trả về 'next', 'redo' (vào vòng Phục thù) hoặc 'done'. */
    advance() {
      s.index++;
      s.missed = false;
      if (s.index < s.list.length) return 'next';
      if (mode.redo_wrong && !s.redo && s.wrong.length) {
        s.redo = true;
        s.list = s.wrong;
        s.index = 0;
        return 'redo';
      }
      return 'done';
    },
    /** Gọi mỗi giây khi có đồng hồ. Trả về true khi hết giờ. */
    tick() {
      s.secondsLeft--;
      return s.secondsLeft <= 0;
    },
    /** Điểm thang 10, làm tròn. */
    get score() {
      return Math.round((s.right / s.total) * 10);
    },
  };
};

/** Khôi phục một đề Ôn, kể cả giữa vòng Phục thù. Trả về null nếu đề đã thay đổi. */
export const restoreSession = (mode, questions, saved) => {
  if (!mode.redo_wrong || !questions || !Array.isArray(saved?.order) || saved.order.length !== questions.length)
    return null;
  const { order, index, right, wrong, missed, redo } = saved;
  if (
    !Array.isArray(wrong) ||
    !Number.isInteger(index) ||
    index < 0 ||
    index >= (redo ? wrong.length : questions.length)
  )
    return null;
  const bank = new Map(questions.map((q) => [q.id, q]));
  const list = [];
  const sameChoices = (a, b) => Array.isArray(b) && a.length === b.length && a.every((x) => b.includes(x));
  for (const item of order) {
    const q = bank.get(item?.id);
    if (!q) return null;
    bank.delete(q.id);
    const copy = structuredClone(q);
    if (q.options) {
      if (!sameChoices(q.options, item.options)) return null;
      copy.options = [...item.options];
    }
    for (const [i, step] of (copy.data.steps ?? []).entries()) {
      if (!sameChoices(step.options, item.steps?.[i])) return null;
      step.options = [...item.steps[i]];
    }
    list.push(copy);
  }

  // Đi lại các câu đã chấm để khôi phục cả thống kê và hàng đợi câu sai.
  const session = createSession(mode, list);
  for (const q of list.slice(0, redo ? list.length : index)) {
    if (wrong.includes(q.id)) session.markWrong();
    else session.markRight();
    session.advance();
  }
  if (session.state.redo !== redo) return null;
  if (redo) for (let i = 0; i < index; i++) session.advance();
  if (missed) session.markWrong();
  if (
    session.state.right !== right ||
    session.state.wrong.length !== wrong.length ||
    session.state.wrong.some((q, i) => q.id !== wrong[i])
  )
    return null;
  return session;
};
