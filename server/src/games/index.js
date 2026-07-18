// games/index.js — registry of playable games. GameManager looks games up here,
// keeping the engine reusable across Texas History units.

import sabinePass from './sabinePass.js';

export const GAMES = {
  [sabinePass.id]: sabinePass,
};

export function getGame(id) {
  return GAMES[id] || null;
}
