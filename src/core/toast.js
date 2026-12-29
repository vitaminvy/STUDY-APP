/* Thông báo ngắn ở cuối màn hình. */
let current = { text: '', on: false };
let hide;
const listeners = new Set();
const set = (next) => {
  current = next;
  listeners.forEach((listener) => listener());
};

export const subscribeToast = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const readToast = () => current;

export const toast = (text) => {
  clearTimeout(hide);
  set({ text, on: true });
  hide = setTimeout(() => set({ text, on: false }), 2400);
};
