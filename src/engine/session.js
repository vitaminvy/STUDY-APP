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
