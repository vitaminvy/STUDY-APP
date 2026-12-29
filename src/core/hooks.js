/* Các hook dùng chung. */
import { useEffect, useState, useSyncExternalStore } from 'react';
import { state, subscribe } from './store.js';

/** Tiến độ của bé. Component tự vẽ lại khi tiến độ đổi. */
export const useStore = () => useSyncExternalStore(subscribe, () => state);

/** Hẹn giờ và chờ đọc xong, tự bỏ khi component biến mất. Dùng hook này thay cho setTimeout. */
export const useLater = () => {
  const [later] = useState(() => {
    const timers = new Set();
    let life = 0; // tăng mỗi lần component biến mất, để bỏ các việc còn chờ
    return {
      wait(ms, fn) {
        const id = setTimeout(() => {
          timers.delete(id);
          fn();
        }, ms);
        timers.add(id);
      },
      after(promise, fn) {
        const mine = life;
        promise.then(() => mine === life && fn());
      },
      stop() {
        life++;
        timers.forEach(clearTimeout);
        timers.clear();
      },
    };
  });
  useEffect(() => later.stop, [later]);
  return later;
};
