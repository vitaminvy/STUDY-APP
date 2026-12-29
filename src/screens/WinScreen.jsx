/* RƯƠNG THƯỞNG cuối màn, kèm điểm và phần cần ôn khi Kiểm tra. */
import { useEffect, useRef, useState } from 'react';
import { Art } from '../art/Art.jsx';
import { ico } from '../art/icons.js';
import { chest } from '../art/props.js';
import { centerOf, confetti } from '../core/fx.js';
import { sfx } from '../core/sound.js';
import { speak } from '../core/speech.js';
import { state, update } from '../core/store.js';
import { config, exams, skills } from '../data/index.js';
import { nextPlay } from '../engine/access.js';
import { useHero } from '../ui/Controls.jsx';

const chestArt = chest();

const noteFor = ({ playedSkill, mode, score, weak, weakSkills }) => {
  const skill = skills[playedSkill];
  if (mode === 'hoc') return `Mẹo nhớ: ${skill.quick_tip}`;
  if (mode !== 'thi') return '';
  if (!weak.length) return score === 10 ? 'Báo cho bố mẹ: con làm đúng hết rồi' : 'Hết giờ rồi, mình thử lại nhé!';
  if (exams[playedSkill])
    return `Báo cho bố mẹ: cần ôn thêm ${weakSkills.map((id) => skills[id].short.toLowerCase()).join(', ')}`;
  return `Báo cho bố mẹ: cần ôn thêm ${skill.short.toLowerCase()} (${weak.join('; ')})`;
};

export const WinScreen = ({ go, setSkillId, playedSkill, mode, set, coin, score, weak, weakSkills }) => {
  const skill = skills[playedSkill];
  const note = noteFor({ playedSkill, mode, score, weak, weakSkills });
  const [open, setOpen] = useState(false);
  const chestRef = useRef(null);
  const paid = useRef(false); // chạm hai lần thật nhanh cũng chỉ được thưởng một lần
  const hero = useHero();
  const next = nextPlay(playedSkill, mode, set, state.bossPlays, config.free);
  const playNext = () => {
    const review = next.mode === 'on' && state.reviews.find((r) => r.skillId === next.skillId && r.set === next.set);
    if (review) return go('map', { review });
    setSkillId(next.skillId);
    go('play', { mode: next.mode, set: next.set });
  };

  useEffect(() => {
    sfx.win();
    if (mode === 'hoc') speak(skill.quick_tip_audio);
    if (mode === 'thi') speak(`Con được ${score} điểm`);
  }, [mode, score, skill]);

  const openChest = () => {
    if (paid.current) return;
    paid.current = true;
    setOpen(true);
    update({ coins: state.coins + coin });
    sfx.win();
    confetti(centerOf(chestRef.current), 60);
    speak(`Con được ${coin} xu`);
  };

  return (
    <section className="screen on" id="win" aria-label="Phần thưởng">
      <div className="rays" />
      <div className="mid">
        <h2>{mode === 'thi' ? `${score} điểm!` : 'Qua màn rồi!'}</h2>
        <button
          className={`chest ${open ? 'open' : ''}`}
          data-do="chest"
          aria-label="Mở rương"
          ref={chestRef}
          onClick={openChest}
        >
          <Art svg={chestArt} />
        </button>
        <div id="loot">
          {open ? (
            <>
              <p className="gain">
                <Art svg={ico.coin} />+{coin} xu
              </p>
              <div className="row">
                {next && (
                  <button className="big" data-do="next" data-arg={next.set ?? next.skillId} onClick={playNext}>
                    {next.set ? 'Đề tiếp theo' : 'Đánh Boss'}
                  </button>
                )}
                <button className="big alt" data-do="map" onClick={() => go('map')}>
                  Về bản đồ
                </button>
              </div>
              <button className="big shop-link" data-do="home" onClick={() => go('home')}>
                <Art svg={ico.paw} /> Mua đồ cho {hero.name}
              </button>
            </>
          ) : (
            <button className="big" data-do="chest" onClick={openChest}>
              Mở rương
            </button>
          )}
        </div>
        {note && <p className="note">{note}</p>}
      </div>
    </section>
  );
};
