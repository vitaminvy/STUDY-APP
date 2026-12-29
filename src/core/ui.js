/* Mảnh giao diện dùng ở nhiều màn hình. */
import { ico } from '../art/icons.js';
import { characters } from '../art/characters/index.js';
import { state } from './store.js';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ENTITIES[c]);

export const me = () => characters[state.character] || Object.values(characters)[0];
/** Vẽ nhân vật của bé với đồ đang đeo. mood: 'vui' | 'mung' | 'nghi'. */
export const hero = (mood = 'vui') => me().draw(mood, state.wear);

export const purse = () =>
  `<div class="pill" aria-label="${state.coins} xu">${ico.coin}<span>${state.coins}</span></div>`;

export const roundButton = (action, icon, label, extra = '') =>
  `<button class="round ${extra}" data-do="${action}" aria-label="${label}">${ico[icon]}</button>`;
