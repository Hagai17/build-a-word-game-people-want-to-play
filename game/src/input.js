// input.js — the controller: wires the player's clicks and keys to the rules
// in game.js and asks render.js to draw the new state. Also announces each
// move on the screen-reader status line.
import { answerClue, guessSecret, newGame, skipRound } from './game.js';
import { renderEnd, renderPlay, renderStart } from './render.js';

function announce(text) {
  const el = document.querySelector('#status');
  if (el) el.textContent = text;
}

export function startGame(root) {
  let state = newGame();

  const draw = () => {
    if (state.over) {
      renderEnd(root, state, () => startGame(root));
      announce(`The codebook closes. ${state.score} points, ${state.solved} secret words cracked.`);
      return;
    }
    renderPlay(root, state, {
      onSelect: (index) => {
        state = { ...state, activeClue: index };
        draw();
        const input = root.querySelector('#clueInput');
        if (input) input.focus();
      },
      onAnswer: (index, text) => {
        const before = state.solvedClues.size;
        state = answerClue(state, index, text);
        announce(state.message);
        draw();
        const input = root.querySelector('#clueInput');
        if (input) {
          if (state.solvedClues.size === before) { input.value = ''; input.focus(); }
          else {
            // Move to the next unsolved clue so play keeps flowing.
            const next = state.rounds[state.roundIndex].clues.findIndex((_, i) => !state.solvedClues.has(i));
            if (next !== -1) { state = { ...state, activeClue: next }; draw(); }
            input.focus();
          }
        }
      },
      onGuessSecret: (text) => {
        state = guessSecret(state, text);
        announce(state.message);
        draw();
        if (!state.over) {
          const input = root.querySelector('#secretInput');
          if (input) { input.value = ''; }
        }
      },
      onSkip: () => {
        state = skipRound(state);
        announce(state.message);
        draw();
      },
    });
  };

  renderStart(root, () => {
    announce('Round one. Six clues, six first letters — one secret word hiding in plain sight.');
    draw();
  });
  return { get state() { return state; } };
}
