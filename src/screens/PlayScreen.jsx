/* MÀN CHƠI: đưa từng câu vào đúng khuôn, xử lí đúng, sai, mẹo, đồng hồ. Không chứa luật riêng của bài nào. */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Art } from '../art/Art.jsx';
import { beast } from '../art/monster.js';
import { jungle, lava } from '../art/scenes.js';
import { centerOf, confetti, fly, shake, starSvg } from '../core/fx.js';
import { useLater } from '../core/hooks.js';
import { sfx } from '../core/sound.js';
import { speak } from '../core/speech.js';
import { saveResult, saveReview } from '../core/store.js';
import { toast } from '../core/toast.js';
import { exams, landOf, rulesOf, skills } from '../data/index.js';
import { fixedSet, questionsFor } from '../engine/sets.js';
import { createSession, restoreSession } from '../engine/session.js';
import { templates } from '../templates/index.js';
import { Purse, RoundButton, useHero } from '../ui/Controls.jsx';
import { ChoiceDialog } from '../ui/ChoiceDialog.jsx';
import { GameContext } from '../ui/game.jsx';

const pause = (ms) => new Promise((done) => setTimeout(done, ms));
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/** Đề bài, với các từ khóa được tô nổi. */
const Question = ({ text, keywords }) => {
  let parts = [text];
  for (const word of keywords)
    parts = parts.flatMap((part) => {
      const at = typeof part === 'string' ? part.indexOf(word) : -1;
      return at < 0 ? [part] : [part.slice(0, at), <mark key={word}>{word}</mark>, part.slice(at + word.length)];
    });
  return <span>{parts}</span>;
};

/** Lời dạy của câu này ở chế độ Học. */
const lessonFor = (mode, question, index) => mode === 'hoc' && skills[question.skill_id].lesson_script[index];

/** Câu Nghé nói khi mở một câu hỏi. */
const greeting = (mode, { list, index, redo }) => {
  const question = list[index];
  const lesson = lessonFor(mode, question, index);
  if (lesson) return lesson;
  if (redo) return 'Làm lại là nhớ ngay!';
  return mode === 'thi' ? 'Ném sao vào Quái Quên!' : templates[question.game_template].hint;
};

export const PlayScreen = ({ go, skillId, mode, set, progress }) => {
  const exam = mode === 'thi';
  const rules = rulesOf(skillId, mode);
  const review = mode === 'on' && set != null;
  const [confirmExit, setConfirmExit] = useState(false);
  const [session] = useState(() => {
    if (review && progress) {
      const restored = restoreSession(rules, fixedSet(skillId, set), progress);
      if (restored) return restored;
    }
    return createSession(rules, questionsFor(skillId, mode, set));
  });
  useLayoutEffect(() => {
    if (review) saveReview(skillId, set, session.snapshot());
  }, [review, skillId, set, session]);
  const [view, setView] = useState(() => ({ ...session.state })); // bản chụp của lượt chơi để vẽ
  const [turn, setTurn] = useState(0); // tăng mỗi câu, kể cả câu làm lại
  const [talk, setTalk] = useState(() => ({ mood: 'vui', text: greeting(mode, session.state) }));
  const [cheer, setCheer] = useState(false);
  const [boss, setBoss] = useState({ hits: 0, hurt: false });
  const [dockHost, setDockHost] = useState(null);

  const busy = useRef(false); // đang chờ sang câu, không nhận thêm thao tác
  const touched = useRef(false); // bé đã bắt tay vào câu này
  const template = useRef(null);
  const [stage, heroBox, bossBox, bar] = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const { wait, after } = useLater();
  const hero = useHero();
  const land = landOf(skillId);
  const background = useMemo(() => (exam ? lava() : jungle(land)), [exam, land]);
  const bossArt = useMemo(() => beast(boss.hurt ? 'dau' : ''), [boss.hurt]);

  const q = view.list[view.index];
  const { Component, layout } = templates[q.game_template];
  const say = (text) => setTalk((old) => ({ ...old, text }));

  /* ---------- Sang câu và kết thúc ---------- */
  const finished = useRef(false);
  const finish = () => {
    // Có thể hết giờ đúng lúc hiệu ứng câu cuối kết thúc.
    if (finished.current) return;
    finished.current = true;
    const { right, total, wrong, bySkill } = session.state;
    const weak = [...new Set(wrong.map((x) => x.label))];
    const coin = saveResult(skillId, mode, { right, total, wrong: weak, set });
    // Trận Boss ghi thêm kết quả riêng cho từng kĩ năng, ở mục 'boss'.
    if (exams[skillId]) for (const [id, result] of Object.entries(bySkill)) saveResult(id, 'boss', result);
    const weakSkills = [...new Set(wrong.map((x) => x.skill_id))];
    go('win', { playedSkill: skillId, mode, set, coin, score: session.score, weak, weakSkills });
  };
  const exit = () => {
    if (exam) return setConfirmExit(true);
    if (review && !session.current) return finish();
    go('map');
  };
  const step = (advanced) =>
    wait(template.current.leave?.() || 0, () => {
      const next = advanced ?? session.advance();
      if (next === 'done') return finish();
      if (next === 'redo') toast('Vòng Phục thù! Sửa câu sai để mở rương.');
      setView({ ...session.state });
      setTalk({ mood: 'vui', text: greeting(mode, session.state) });
      setCheer(false);
      setTurn((n) => n + 1);
    });
  /** Đợi đọc xong rồi mới sang câu, nhưng không bắt bé chờ quá lâu. */
  const leaveAfter = (least, talking, advanced) =>
    after(Promise.all([pause(least), Promise.race([talking, pause(4500)])]), () => step(advanced));

  /* ---------- Đúng, sai, mẹo ---------- */
  const hitBoss = () => {
    fly(starSvg, 64, centerOf(heroBox.current), centerOf(bossBox.current), { ms: 620, arc: 140 });
    wait(620, () => {
      sfx.hit();
      setBoss(({ hits }) => ({ hits: hits + 1, hurt: true }));
      confetti(centerOf(bossBox.current), 14);
    });
    wait(1500, () => setBoss((old) => ({ ...old, hurt: false })));
  };
  const good = (text, el = stage.current) => {
    if (busy.current) return;
    busy.current = true;
    session.markRight();
    setTalk({ mood: 'mung', text });
    sfx.ok();
    confetti(centerOf(el), 18);
    if (exam) hitBoss();
    else {
      setCheer(true);
      for (let i = 0; i < 4; i++) fly(starSvg, 30, centerOf(el), centerOf(bar.current), { delay: i * 80, ms: 700 });
    }
    // Ghi câu tiếp theo ngay cả khi bé thoát lúc Nghé còn đang khen.
    const advanced = review ? session.advance() : undefined;
    if (review && advanced !== 'done') saveReview(skillId, set, session.snapshot());
    leaveAfter(2000, speak(`Đúng rồi! ${text}`), advanced);
  };
  const tip = () => {
    if (!rules.tip || busy.current) return;
    const answer = template.current.tip();
    if (!answer) return; // mẹo đang chạy dở
    const { text, audio } = typeof answer === 'string' ? { text: answer, audio: answer } : answer;
    setTalk({ mood: 'nghi', text });
    speak(audio);
  };
  const bad = (el) => {
    if (busy.current) return;
    sfx.no();
    shake(el);
    session.markWrong();
    if (review) saveReview(skillId, set, session.snapshot());
    if (!exam) return tip();
    busy.current = true;
    const text = template.current.reveal();
    setTalk({ mood: 'nghi', text: `Quái né mất! ${text}` });
    leaveAfter(2400, speak(text));
  };
  /** Mọi thao tác của bé trong khuôn game đi qua đây. */
  const tap = (handler) => (event) => {
    if (busy.current) return;
    touched.current = true;
    handler(event.currentTarget);
  };

  /* ---------- Mở đầu mỗi câu ---------- */
  useLayoutEffect(() => {
    busy.current = false;
    touched.current = false;
    // Chỉ có khi chạy `npm run dev`, để bài kiểm thử tự chơi biết đáp án.
    if (import.meta.env.DEV) window.__game = () => ({ q, mode, busy: busy.current });
  }, [turn, q, mode]);

  const latestTip = useRef(tip);
  useLayoutEffect(() => {
    latestTip.current = tip;
  });
  useEffect(() => {
    const lesson = lessonFor(mode, session.current, session.state.index);
    const audio = session.current.audio_text;
    const talking = speak(lesson ? `${lesson} ${audio}` : audio);
    if (!lesson) return;
    // Chế độ Học tự diễn mẹo sau khi đọc xong, trừ khi bé đã bắt tay vào làm.
    let same = true;
    after(Promise.all([talking, pause(2200)]), () => same && !touched.current && latestTip.current());
    return () => {
      same = false;
    };
  }, [turn, mode, session, after]);

  /* ---------- Đồng hồ khi Kiểm tra ---------- */
  const timeUp = useRef(finish);
  useLayoutEffect(() => {
    timeUp.current = finish;
  });
  useEffect(() => {
    if (!exam) return;
    const timer = setInterval(() => {
      const over = session.tick();
      setView((old) => ({ ...old, secondsLeft: session.state.secondsLeft }));
      if (!over) return;
      clearInterval(timer);
      toast('Hết giờ rồi, mình xem kết quả nhé!');
      timeUp.current();
    }, 1000);
    return () => clearInterval(timer);
  }, [exam, session]);

  const place = view.redo ? 'Phục thù' : `${view.index + 1} / ${view.list.length}`;
  const track = layout === 'track';
  return (
    <GameContext value={{ q, mode, good, bad, say, tap, dockHost }}>
      <section className="screen on" id="play" aria-label="Màn chơi">
        <div className="scene" id="scene">
          <Art svg={background} />
          <div className="hud">
            <RoundButton name="map" icon="x" label="Về bản đồ" onClick={exit} />
            <div className="steps" ref={bar}>
              <i style={{ width: `${(view.index / view.list.length) * 100}%` }} />
              <b>{exam ? clock(view.secondsLeft) : place}</b>
            </div>
            <Purse />
          </div>
          <div className={`col ${track ? 'track' : ''}`}>
            <div className={`sign ${q.big ? '' : 'long'}`} id="sign">
              <RoundButton name="read" icon="say" label="Nghe đọc đề" onClick={() => speak(q.audio_text)} />
              <Question text={q.question_text} keywords={q.keywords_highlight} />
            </div>
            <div id="stage" ref={stage}>
              <Component key={turn} ref={template} />
            </div>
          </div>
          {exam ? (
            <div className={`boss ${track ? '' : 'mini'} ${boss.hurt ? 'hit' : ''}`} id="boss" ref={bossBox}>
              <div className="hp">
                {view.list.map((_, i) => (
                  <i key={i} className={i >= view.list.length - boss.hits ? 'off' : ''} />
                ))}
              </div>
              <div className="body">
                <Art svg={bossArt} />
              </div>
            </div>
          ) : (
            <RoundButton name="tip" icon="bulb" label="Mẹo nhớ" className="tip" onClick={tip} />
          )}
          <div className={`hero ${cheer ? 'cheer' : ''}`} id="hero" ref={heroBox}>
            <Art svg={hero.draw(talk.mood)} />
          </div>
          <div className="say" id="say" aria-live="polite">
            {talk.text}
          </div>
        </div>
        <div ref={setDockHost} style={{ display: 'contents' }} />
      </section>
      {confirmExit && (
        <ChoiceDialog
          title="Bỏ bài này nhé?"
          mood="nghi"
          detail="Bài này sẽ không được lưu."
          onClose={() => setConfirmExit(false)}
        >
          <button className="big" data-do="stay" onClick={() => setConfirmExit(false)}>
            Làm tiếp
          </button>
          <button className="big alt" data-do="quit" onClick={() => go('map')}>
            Bỏ bài
          </button>
        </ChoiceDialog>
      )}
    </GameContext>
  );
};
