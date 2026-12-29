import { P, C, E, R, S, G, L } from './svg.js';
import { star } from './icons.js';
import { palm, decor } from './islands.js';
const looks = {
  nhan: ['#38b6ff', '#c9f4ff', '#6fdc5a', '#2fa04c'],
  hinh: ['#2a2a78', '#c86bb8', '#ffb65c', '#e0762f'],
  do: ['#1fc0c9', '#d8fbe9', '#7be08a', '#279a6b'],
  so: ['#4aa8ff', '#ffeec2', '#7ed957', '#3f9d4f'],
  dl: ['#2f8fd8', '#d3f5ff', '#46c9a8', '#23806a'],
  van: ['#7db8ff', '#ffe3f0', '#8fdc6a', '#46a052'],
  cong: ['#ff9a56', '#ffe9a8', '#a5dc52', '#5d9f35'],
};
export const jungle = (k = 'nhan') =>
  S(
    1000,
    700,
    `<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${looks[k][0]}"/><stop offset="1" stop-color="${looks[k][1]}"/></linearGradient><linearGradient id="gr" x2="0" y2="1"><stop stop-color="${looks[k][2]}"/><stop offset="1" stop-color="${looks[k][3]}"/></linearGradient></defs>` +
      R(-10, -10, 1020, 720, 0, 'url(#sk)') +
      C(790, 140, 86, '#fff', 'opacity=".3"') +
      C(790, 140, 60, '#ffe14d') +
      P(
        'M60 460Q60 270 120 250Q190 250 200 460zM230 460Q230 330 290 300Q350 310 350 460zM640 460Q640 290 710 270Q780 290 780 460zM820 460Q830 220 900 210Q980 230 980 460z',
        '#7fc7dc',
      ) +
      P(
        'M130 250Q190 250 200 460H150zM300 302Q350 310 350 460H310zM720 272Q780 290 780 460H740zM910 212Q980 230 980 460H930z',
        '#62b0cb',
      ) +
      P('M-10 470Q140 370 330 440Q500 370 690 440Q860 370 1010 440V710H-10z', '#45bd77') +
      P('M-10 500Q240 420 500 480Q760 420 1010 490V710H-10z', 'url(#gr)') +
      (decor[k] ? G(20, 215, 2, decor[k]) + G(520, 215, 2, decor[k]) : '') +
      palm(90, 500, 1.8) +
      palm(905, 500, 1.9) +
      palm(300, 474, 1.1) +
      palm(705, 474, 1.15) +
      [
        [330, 640],
        [420, 650],
        [640, 600],
        [850, 640],
        [540, 690],
      ]
        .map(([x, y], i) =>
          G(
            x,
            y,
            1,
            [0, 72, 144, 216, 288]
              .map(
                (a) =>
                  `<circle cx="0" cy="-9" r="7" transform="rotate(${a})" fill="${['#ff7eb0', '#fff', '#ffe14d'][i % 3]}"/>`,
              )
              .join('') + C(0, 0, 5, '#f0a400'),
          ),
        )
        .join(''),
    'class="bg" preserveAspectRatio="xMidYMax slice"',
  );
export const lava = () =>
  S(
    1000,
    700,
    `<defs><linearGradient id="nk" x2="0" y2="1"><stop stop-color="#2a0f5c"/><stop offset=".7" stop-color="#c2417a"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient></defs>` +
      R(-10, -10, 1020, 720, 0, 'url(#nk)') +
      [
        [120, 90],
        [260, 170],
        [420, 70],
        [610, 130],
        [760, 60],
        [890, 180],
        [520, 210],
        [60, 240],
      ]
        .map(([x, y], i) => G(x, y, i % 2 ? 0.35 : 0.55, star('#ffe9a8')))
        .join('') +
      P(
        'M-10 520Q90 470 170 260Q230 285 290 260Q360 460 450 520zM560 520Q660 440 730 220Q800 245 860 220Q920 440 1010 510V540H560z',
        '#4b1f6e',
      ) +
      P('M240 282Q270 276 290 260Q360 460 450 520H300zM810 240Q840 236 860 220Q920 440 1010 510H860z', '#381453') +
      E(230, 264, 60, 10, '#ffb52e') +
      E(795, 224, 65, 11, '#ffb52e') +
      L('M225 268Q205 360 232 440M790 228Q820 330 780 430', '#ff7a2e', 14) +
      P('M-10 500H1010V710H-10z', '#5c2a80') +
      E(500, 570, 430, 86, '#8545ad') +
      E(500, 556, 390, 68, '#a765cf') +
      [110, 890]
        .map(
          (x) =>
            R(x - 14, 470, 28, 130, 6, '#3a1857') +
            P(`M${x} 400Q${x + 34} 440 ${x + 18} 474H${x - 18}Q${x - 34} 440 ${x} 400z`, '#ff7a2e') +
            P(`M${x} 432Q${x + 16} 454 ${x + 9} 474H${x - 9}Q${x - 16} 454 ${x} 432z`, '#ffe14d'),
        )
        .join(''),
    'class="bg" preserveAspectRatio="xMidYMax slice"',
  );
