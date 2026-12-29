/* BẢN ĐỒ: các đảo và bảng chọn kĩ năng, chế độ. Đảo tự mở khi có kĩ năng chơi được. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Art } from '../art/Art.jsx';
import { ico, star } from '../art/icons.js';
import { cloud, isle, palm } from '../art/islands.js';
import { beast } from '../art/monster.js';
import { chest } from '../art/props.js';
import { C, E, G, L, P, S, nest } from '../art/svg.js';
import { useStore } from '../core/hooks.js';
import { sfx } from '../core/sound.js';
import { hush, speak } from '../core/speech.js';
import { update } from '../core/store.js';
import { toast } from '../core/toast.js';
import {
  config,
  exams,
  hasSets,
  landOf,
  lands,
  modes,
  playableOn,
  setNumbers,
  setSize,
  skills,
  titleOf,
} from '../data/index.js';
import { bossPlaysLeft, canPlaySet, firstOpenSet, isSetDone } from '../engine/access.js';
import { ChoiceDialog } from '../ui/ChoiceDialog.jsx';
import { Purse, RoundButton, useHero } from '../ui/Controls.jsx';

const isleArt = Object.fromEntries(lands.map(({ id }) => [id, S(240, 200, isle[id]())]));

/** Sóng, cá và đường chấm nối các đảo, vẽ theo cỡ thật của màn hình. */
const drawSea = ({ width: W, height: H, wide }) => {
  const spots = lands.map((land) => {
    const [x, y] = wide ? land.landscape : land.portrait;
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
  return (
    waves +
    L(path, '#0a6f93', 16, 'opacity=".35"') +
    L(path, '#fff6cf', 9, 'stroke-dasharray="1 21"') +
    school.map(fish).join('')
  );
};

/** Cỡ của bản đồ, đo lại khi xoay máy hoặc đổi cỡ cửa sổ. */
const useWorldSize = (ref) => {
  const [size, setSize] = useState(null);
  useLayoutEffect(() => {
    const measure = () =>
      setSize({
        width: ref.current.clientWidth,
        height: ref.current.clientHeight,
        wide: innerWidth >= 760 && innerWidth > innerHeight,
      });
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, [ref]);
  return size;
};

const modeArt = {
  hoc: (hero) =>
    S(
      260,
      190,
      E(130, 190, 150, 54, '#4ccb62') +
        palm(222, 172, 1.2) +
        G(48, 2, 0.8, nest(hero.draw('vui', 'non').replace(/style="[^"]*"/, ''), 200, 226)),
    ),
  on: () =>
    S(260, 190, E(130, 186, 150, 46, '#ffe2a0') + palm(30, 170, 1.1) + G(48, 20, 0.68, nest(chest(), 260, 230))),
  thi: () => S(260, 190, E(130, 184, 150, 42, '#c2417a') + G(38, 4, 0.72, nest(beast(), 260, 250))),
};

const doneStar = S(40, 40, star());
const lockedMessage = 'Nhờ bố mẹ mở nhé!';

const ModeSheet = ({ skillId, setSkillId, onClose, onStart }) => {
  const ref = useRef(null);
  const hero = useHero();
  const land = lands.find((l) => l.id === landOf(skillId));
  const exam = exams[skillId];
  const { sets, bossPlays, reviews } = useStore();
  const progress = sets[skillId] ?? {};
  const numbered = hasSets(skillId);
  const [selected, select] = useState(() => firstOpenSet(progress, config.free));
  const [locked, showLock] = useState(false);
  const left = bossPlaysLeft(bossPlays, config.free);
  const askParents = () => {
    showLock(true);
    speak(lockedMessage);
  };
  const start = (mode) => {
    const needsSet = numbered && mode !== 'hoc';
    if ((exam && !left) || (needsSet && !canPlaySet(selected, config.free))) return askParents();
    onStart(mode, needsSet ? selected : undefined);
  };
  const caption = (id, mode) => {
    if (exam) return `${exam.count} câu trộn · ${exam.minutes} phút`;
    if (id === 'hoc') return `${mode.count} câu tập thử`;
    if (!numbered) return mode.place;
    if (!selected) return 'Chưa mở đề';
    if (id === 'on' && reviews.some((r) => r.skillId === skillId && r.set === selected))
      return `Đề ${selected} · Chơi tiếp`;
    return `Đề ${selected} · ${id === 'thi' ? mode.minutes + ' phút' : setSize + ' câu'}`;
  };
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog id="sheet" ref={ref} onCancel={onClose}>
      <div className="sheet">
        <header>
          <h2>{land.name}</h2>
          <RoundButton name="close" icon="x" label="Đóng" onClick={onClose} />
        </header>
        {!exam && (
          <div className="tabs">
            {playableOn(land.id).map((id) => (
              <button
                key={id}
                data-do="skill"
                data-arg={id}
                aria-pressed={id === skillId}
                onClick={() => {
                  sfx.tap();
                  setSkillId(id);
                }}
              >
                {titleOf(id)}
              </button>
            ))}
          </div>
        )}
        {(numbered || locked) && (
          <div className="set-heading">
            {numbered && <strong>Chọn đề</strong>}
            {locked && (
              <span className="lock-note" role="status">
                <Art svg={hero.draw('nghi')} />
                {lockedMessage}
              </span>
            )}
          </div>
        )}
        {numbered && (
          <div className="set-row" role="group" aria-label="Chọn đề cho Ôn và Kiểm tra">
            {setNumbers.map((n) => {
              const open = canPlaySet(n, config.free);
              const done = isSetDone(progress[n]);
              return (
                <button
                  key={n}
                  data-do="set"
                  data-arg={n}
                  aria-pressed={n === selected}
                  aria-label={`Đề ${n}${done ? ', đã xong' : ''}${open ? '' : ', đang khóa'}`}
                  className={open ? '' : 'locked'}
                  onClick={() => {
                    sfx.tap();
                    if (!open) return askParents();
                    hush();
                    showLock(false);
                    select(n);
                  }}
                >
                  <b>Đề {n}</b>
                  {done && <Art svg={doneStar} />}
                  {!open && <Art svg={ico.lock} />}
                  <small>
                    câu {(n - 1) * setSize + 1}-{n * setSize}
                  </small>
                </button>
              );
            })}
          </div>
        )}
        <div className={`modes ${exam ? 'one' : ''}`}>
          {Object.entries(modes)
            .filter(([id]) => !exam || id === 'thi')
            .map(([id, mode]) => (
              <button
                key={id}
                className="mode"
                data-do="start"
                data-arg={id}
                style={{ background: mode.color }}
                onClick={() => {
                  sfx.tap();
                  start(id);
                }}
              >
                <Art svg={modeArt[id](hero)} />
                <b>{exam ? exam.short : mode.name}</b>
                <span>{caption(id, mode)}</span>
                {exam && Number.isFinite(left) && (
                  <strong className="boss-left">
                    {!left && <Art svg={ico.lock} />}Còn {left} trận
                  </strong>
                )}
              </button>
            ))}
        </div>
      </div>
    </dialog>
  );
};

const ReviewDialog = ({ review, onPlay, onChoose, onClose }) => {
  const { skillId, set, progress } = review;
  const total = progress.redo ? progress.wrong.length : progress.order.length;
  const place = progress.redo ? 'Phục thù' : 'Câu';
  return (
    <ChoiceDialog title="Chơi tiếp nhé?" detail={skills[skillId].short} onClose={onClose}>
      <div className="review-place">
        <strong>
          Đề {set} · {place} {progress.index + 1}/{total}
        </strong>
        <div className="review-track" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <i key={i} className={i < progress.index ? 'passed' : i === progress.index ? 'current' : ''} />
          ))}
        </div>
      </div>
      <button className="big" data-do="resume" onClick={() => onPlay(progress)}>
        Chơi tiếp
      </button>
      <button className="big alt" data-do="restart" onClick={() => onPlay()}>
        Chơi lại từ đầu
      </button>
      <button className="other-lesson" data-do="choose" onClick={onChoose}>
        Chọn bài khác
      </button>
    </ChoiceDialog>
  );
};

export const MapScreen = ({ go, skillId, setSkillId, review }) => {
  const { sound, reviews } = useStore();
  const [pending, setPending] = useState(review);
  const available = reviews.filter((r) => hasSets(r.skillId) && canPlaySet(r.set, config.free));
  const latestLand = available.length ? landOf(available[0].skillId) : null;
  const latest = useRef(null);
  useLayoutEffect(() => {
    latest.current?.scrollIntoView({ block: 'center' });
  }, [latestLand]);
  const world = useRef(null);
  const size = useWorldSize(world);
  const [choosing, setChoosing] = useState(false);
  const hero = useHero();

  const visit = (landId) => {
    sfx.tap();
    const [first] = playableOn(landId);
    if (!first) return toast('Đảo này sắp mở. Mình chơi đảo khác nhé!');
    const saved = available.find((r) => landOf(r.skillId) === landId);
    if (saved) {
      setSkillId(saved.skillId);
      setPending(saved);
      return;
    }
    if (landOf(skillId) !== landId) setSkillId(first);
    setChoosing(true);
  };
  const start = (mode, set) => {
    const saved = mode === 'on' && available.find((r) => r.skillId === skillId && r.set === set);
    if (!saved) return go('play', { mode, set });
    setChoosing(false);
    setPending(saved);
  };
  const toggleSound = () => {
    update({ sound: !sound });
    if (sound) hush();
  };

  return (
    <>
      <section className="screen on" id="map" aria-label="Bản đồ">
        <div className="world" id="world" ref={world}>
          <svg id="sea" aria-hidden="true" dangerouslySetInnerHTML={{ __html: size ? drawSea(size) : '' }} />
          <div className="cloud" style={{ top: '16%' }}>
            <Art svg={cloud} />
          </div>
          <div className="cloud" style={{ top: '52%', animationDelay: '-24s', width: 110 }}>
            <Art svg={cloud} />
          </div>
          <div className="hud">
            <Purse />
            <span className="push" />
            <RoundButton
              name="sound"
              icon={sound ? 'say' : 'mute'}
              label={sound ? 'Tắt âm thanh' : 'Bật âm thanh'}
              onClick={toggleSound}
            />
            <RoundButton name="home" icon="paw" label="Đảo Thú Cưng" className="pink" onClick={() => go('home')} />
          </div>
          {lands.map(({ id, name, portrait, landscape }) => {
            const locked = !playableOn(id).length;
            const paused = available.some((r) => landOf(r.skillId) === id);
            const [x, y] = size?.wide ? landscape : portrait;
            return (
              <button
                key={id}
                className={`isle ${locked ? 'lock' : ''}`}
                ref={id === latestLand ? latest : null}
                data-do="land"
                data-arg={id}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => visit(id)}
              >
                {id === landOf(skillId) && (
                  <span className="go">
                    <Art svg={hero.draw('mung')} />
                  </span>
                )}
                <Art svg={isleArt[id]} />
                <span className="name">{name}</span>
                {paused && <span className="resume-badge">Chơi tiếp</span>}
                {locked && (
                  <span className="badge">
                    <Art svg={ico.lock} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>
      {pending && (
        <ReviewDialog
          review={pending}
          onClose={() => setPending(null)}
          onPlay={(progress) => go('play', { mode: 'on', set: pending.set, progress })}
          onChoose={() => {
            setPending(null);
            setChoosing(true);
          }}
        />
      )}
      {choosing && (
        <ModeSheet
          key={skillId}
          skillId={skillId}
          setSkillId={setSkillId}
          onClose={() => setChoosing(false)}
          onStart={start}
        />
      )}
    </>
  );
};
