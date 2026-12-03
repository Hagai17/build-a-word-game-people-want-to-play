// shots.js — deterministic scene setup for the dossier screenshots.
// ?shot=start|play|end&seed=1 draws one fixed screen: no wall clock, no
// randomness, so the same shot query always draws the same screen.
// Sets window.__shotReady when drawn.
import { newGame } from './game.js';
import { renderEnd, renderPlay, renderStart } from './render.js';

export function setupShot(root, shot) {
  if (shot === 'start') {
    renderStart(root, () => {});
    window.__shotReady = true;
    return;
  }
  if (shot === 'end') {
    const state = newGame();
    // A finished codebook, fixed by hand: 5 of 6 cracked, best streak 4.
    state.score = 930;
    state.solved = 5;
    state.bestStreak = 4;
    state.streak = 2;
    state.history = [
      { secret: 'PLANET', points: 180, cluesSolved: 2, cluesTotal: 6, wrong: 0 },
      { secret: 'GARDEN', points: 175, cluesSolved: 3, cluesTotal: 6, wrong: 0 },
      { secret: 'HARBOR', points: 160, cluesSolved: 6, cluesTotal: 6, wrong: 0 },
      { secret: 'RAINBOW', points: 40, cluesSolved: 4, cluesTotal: 7, wrong: 1, skipped: true },
      { secret: 'LANTERN', points: 195, cluesSolved: 2, cluesTotal: 7, wrong: 0 },
      { secret: 'MYSTERY', points: 180, cluesSolved: 3, cluesTotal: 7, wrong: 1 },
    ];
    state.over = true;
    renderEnd(root, state, () => {});
    window.__shotReady = true;
    return;
  }
  // Default: 'play' — round 2 of 6, GARDEN, three clues solved (G, A, R in
  // the strip), the secret guess "GARDEN" typed in.
  const state = newGame();
  state.roundIndex = 1;
  state.score = 180;
  state.solved = 1;
  state.streak = 1;
  state.bestStreak = 1;
  state.solvedClues = new Set([0, 1, 2]);
  state.activeClue = 3;
  state.history = [{ secret: 'PLANET', points: 180, cluesSolved: 2, cluesTotal: 6, wrong: 0 }];
  state.message = 'Correct! ROSE — its first letter R drops into the secret word. +10 pts.';
  state.messageKind = 'good';
  renderPlay(root, state, {
    onSelect: () => {}, onAnswer: () => {}, onGuessSecret: () => {}, onSkip: () => {},
  });
  const secretInput = root.querySelector('#secretInput');
  if (secretInput) secretInput.value = 'GARDEN';
  window.__shotReady = true;
}
