/* Chuyển màn hình và nhận thao tác chạm. Màn hình đăng ký bằng screen(), nút bấm đăng ký bằng action(). */
import { hush } from './speech.js';

const screens = {};
const actions = {};
let visit = 0;

export const screen = (name, render) => (screens[name] = render);
export const action = (name, handler) => (actions[name] = handler);

/** Mở một màn hình. Mọi hẹn giờ của màn cũ tự bị bỏ. */
export const go = (name, args) => {
  visit++;
  hush();
  document.querySelectorAll('.screen').forEach((el) => {
    el.classList.toggle('on', el.id === name);
    el.innerHTML = '';
  });
  screens[name](document.getElementById(name), args);
};

/** Bọc một hàm để nó chỉ chạy khi bé vẫn còn ở màn hình này. */
export const whileHere = (fn) => {
  const mine = visit;
  return (...args) => (mine === visit ? fn(...args) : undefined);
};
export const wait = (ms, fn) => setTimeout(whileHere(fn), ms);

/** Nút có data-do="ten" data-arg="..." sẽ gọi action('ten'). */
export const listen = () => {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-do]');
    if (el) actions[el.dataset.do](el.dataset.arg, el);
  });
  // Hình SVG bấm được cũng phải bấm được bằng bàn phím.
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('svg [role=button]')) {
      e.preventDefault();
      e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }
  });
};
