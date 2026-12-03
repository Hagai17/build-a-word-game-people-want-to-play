// game.js — the rules of ACROSTIC, nothing about the screen.
// A round hides one secret word. Each clue's answer begins with one of the
// secret's letters, in order: solve clues and the first letters spell the
// secret in plain sight. The player may guess the secret at any time —
// guessing early pays more than grinding every clue, and a wrong secret
// guess costs points and the streak.
import { SECRETS } from './clues.js';

export const CLUE_POINTS = 10;
export const SECRET_BASE = 100;
export const EARLY_BONUS_PER_UNSOLVED = 15;
export const WRONG_SECRET_PENALTY = 10;

export function newGame() {
  return {
    rounds: SECRETS,
    roundIndex: 0,
    score: 0,
    solved: 0,
    streak: 0,
    bestStreak: 0,
    solvedClues: new Set(),
    wrongSecrets: 0,
    activeClue: 0,
    message: 'Six clues, six first letters — one secret word hiding in plain sight.',
    messageKind: 'info',
    history: [],
    over: false,
  };
}

export function currentRound(state) {
  return state.rounds[state.roundIndex];
}

export function secretRevealed(state) {
  const { secret } = currentRound(state);
  return [...secret].map((ch, i) => (state.solvedClues.has(i) ? ch : null));
}

/** Answer one clue. A correct answer locks the row and reveals a secret letter. */
export function answerClue(state, index, rawGuess) {
  if (state.over) return state;
  const guess = rawGuess.trim().toUpperCase();
  const { answer } = currentRound(state).clues[index];
  if (guess.length === 0) {
    return { ...state, message: 'Type an answer for this clue first.', messageKind: 'info' };
  }
  if (state.solvedClues.has(index)) {
    return { ...state, message: 'That clue is already solved — its letter is yours.', messageKind: 'info' };
  }
  if (guess === answer) {
    const solvedClues = new Set(state.solvedClues);
    solvedClues.add(index);
    const { secret } = currentRound(state);
    return {
      ...state,
      solvedClues,
      score: state.score + CLUE_POINTS,
      message: `Correct! ${answer} — its first letter ${secret[index]} drops into the secret word. +${CLUE_POINTS} pts.`,
      messageKind: 'good',
    };
  }
  return {
    ...state,
    message: `"${guess}" does not fit this clue — the blanks say ${answer.length} letters. Try again.`,
    messageKind: 'bad',
  };
}

/** Guess the secret word. A solve ends the round; a miss costs points and the streak. */
export function guessSecret(state, rawGuess) {
  if (state.over) return state;
  const guess = rawGuess.trim().toUpperCase();
  const { secret, clues } = currentRound(state);
  if (guess.length === 0) {
    return { ...state, message: 'Type your guess for the secret word first.', messageKind: 'info' };
  }
  if (guess === secret) {
    const unsolved = clues.length - state.solvedClues.size;
    const secretPoints = SECRET_BASE + EARLY_BONUS_PER_UNSOLVED * unsolved;
    const secretGain = Math.max(0, secretPoints - WRONG_SECRET_PENALTY * state.wrongSecrets);
    const roundPoints = CLUE_POINTS * state.solvedClues.size + secretGain;
    const streak = state.streak + 1;
    const entry = {
      secret,
      points: roundPoints,
      cluesSolved: state.solvedClues.size,
      cluesTotal: clues.length,
      wrong: state.wrongSecrets,
    };
    const next = {
      ...state,
      score: state.score + secretGain,
      solved: state.solved + 1,
      streak,
      bestStreak: Math.max(state.bestStreak, streak),
      history: [...state.history, entry],
      message: `CRACKED IT! The secret word is ${secret} — +${secretGain} pts for the secret.`,
      messageKind: 'good',
    };
    return advanceRound(next);
  }
  return {
    ...state,
    wrongSecrets: state.wrongSecrets + 1,
    streak: 0,
    message: `"${guess}" is not the secret word. −${WRONG_SECRET_PENALTY} pts if you crack it — the first letters never lie.`,
    messageKind: 'bad',
  };
}

/** Give up on this round: the secret is revealed, no secret points, streak resets. */
export function skipRound(state) {
  if (state.over) return state;
  const { secret, clues } = currentRound(state);
  const next = {
    ...state,
    streak: 0,
    history: [...state.history, {
      secret,
      points: CLUE_POINTS * state.solvedClues.size,
      cluesSolved: state.solvedClues.size,
      cluesTotal: clues.length,
      wrong: state.wrongSecrets,
      skipped: true,
    }],
    message: `The secret stays hidden this time. It was ${secret}.`,
    messageKind: 'warn',
  };
  return advanceRound(next);
}

function advanceRound(state) {
  if (state.roundIndex + 1 >= state.rounds.length) {
    return { ...state, over: true, roundIndex: state.roundIndex + 1 };
  }
  return {
    ...state,
    roundIndex: state.roundIndex + 1,
    solvedClues: new Set(),
    wrongSecrets: 0,
    activeClue: 0,
  };
}

/** Rank titles for the end screen, by secrets cracked out of 6. */
export function rankTitle(solved) {
  if (solved >= 6) return 'Master Codebreaker';
  if (solved >= 5) return 'Sharp-Eyed Sleuth';
  if (solved >= 3) return 'Pattern Spotter';
  if (solved >= 1) return 'Apprentice Decoder';
  return 'The Secrets Stay Hidden';
}
