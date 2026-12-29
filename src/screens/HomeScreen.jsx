/* ĐẢO THÚ CƯNG: mua và thay phụ kiện. */
import { useRef, useState } from 'react';
import { Art } from '../art/Art.jsx';
import { ico } from '../art/icons.js';
import { jungle } from '../art/scenes.js';
import { iconWear, wear } from '../art/wear.js';
import { centerOf, confetti } from '../core/fx.js';
import { useStore } from '../core/hooks.js';
import { sfx } from '../core/sound.js';
import { update } from '../core/store.js';
import { toast } from '../core/toast.js';
import { shop } from '../data/index.js';
import { Purse, RoundButton, useHero } from '../ui/Controls.jsx';

const background = jungle();

export const HomeScreen = ({ go }) => {
  const { coins, owned, wear: wearing } = useStore();
  const [mood, setMood] = useState('vui');
  const heroRef = useRef(null);
  const hero = useHero();

  const pick = ({ id, cost }) => {
    const next = wearing === id ? '' : id;
    if (owned.includes(id)) update({ wear: next });
    else if (coins < cost) {
      sfx.no();
      return toast(`Còn thiếu ${cost - coins} xu. Chơi thêm nhé!`);
    } else update({ coins: coins - cost, owned: [...owned, id], wear: id });
    setMood('mung');
    sfx.ok();
    if (next) confetti(centerOf(heroRef.current), 24);
  };

  return (
    <section className="screen on" id="home" aria-label="Đảo Thú Cưng">
      <div className="scene">
        <Art svg={background} />
        <div className="hud">
          <RoundButton name="map" icon="back" label="Về bản đồ" onClick={() => go('map')} />
          <span className="push" />
          <Purse />
        </div>
        <div className="hero" id="hero" ref={heroRef}>
          <Art svg={hero.draw(mood)} />
        </div>
      </div>
      <div className="shop">
        {shop.map((item) => {
          const on = wearing === item.id;
          return (
            <button
              key={item.id}
              className="item"
              data-do="buy"
              data-arg={item.id}
              aria-pressed={on}
              onClick={() => pick(item)}
            >
              <svg viewBox={iconWear[item.id]} aria-hidden="true" dangerouslySetInnerHTML={{ __html: wear[item.id] }} />
              {item.name}
              <em>
                {owned.includes(item.id) ? (
                  on ? (
                    'Đang đeo'
                  ) : (
                    'Đeo'
                  )
                ) : (
                  <>
                    <Art svg={ico.coin} />
                    {item.cost}
                  </>
                )}
              </em>
            </button>
          );
        })}
      </div>
    </section>
  );
};
