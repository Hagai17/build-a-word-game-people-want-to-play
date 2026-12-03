// render.js — draws the three screens of ACROSTIC into #app.
// Start: the trick, the rules, the controls. Play: the secret-word strip,
// the clue rows, the secret guess. End: the codebook with every round's score.
import { blanksFor } from './clues.js';
import { rankTitle, secretRevealed } from './game.js';

function topbar(state, totalRounds) {
  const round = Math.min(state.roundIndex + 1, totalRounds);
  return `<div class="topbar">
    <div class="brand"><span class="brandmark">A</span> ACROSTIC</div>
    <div class="purse">
      <span class="round">ROUND ${round} / ${totalRounds}</span>
      <span class="score">${state.score} pts</span>
    </div>
  </div>`;
}

function secretStrip(letters) {
  return `<div class="tiles secret-strip" role="img" aria-label="secret word">${letters
    .map((ch) => (ch === null
      ? '<span class="tile hidden">?</span>'
      : `<span class="tile revealed">${ch}</span>`))
    .join('')}</div>`;
}

export function renderStart(root, onStart) {
  root.innerHTML = `
    <div class="card hero">
      <h1>ACROSTIC</h1>
      <p class="tagline">Six clues. Six first letters. One secret word hiding in plain sight.</p>
      <div class="steps">
        <div class="step"><b>1 · Solve the clues</b><span>Each clue hides one word. Its first letter is one letter of the secret word — in order.</span></div>
        <div class="step"><b>2 · Watch the secret spell itself</b><span>Every solved clue drops its first letter into the strip above. Three letters in, you can already smell the word.</span></div>
        <div class="step"><b>3 · Crack it early</b><span>Guess the secret word any time. The fewer clues you needed, the bigger the prize — a wrong guess costs points.</span></div>
      </div>
      <p class="controls"><b>Controls:</b> click a clue, type its answer + <b>Enter</b> · type the secret word + <b>GUESS THE SECRET</b> · <b>Skip</b> gives up the round · 6 rounds, no timer, no network.</p>
      <button class="bigbtn" id="startBtn">OPEN THE CODEBOOK</button>
      <p class="sample">Tonight's first case, for example — the secret is DOG:
        ${secretStrip(['D', 'O', 'G'])}
        <em>D — "It barks and wags its tail" → DOG · O — "The wide blue that swallows the shore" → OCEAN · G — "A fenced patch where flowers grow" → GARDEN</em></p>
    </div>`;
  root.querySelector('#startBtn').addEventListener('click', onStart);
  root.querySelector('#startBtn').focus();
}

export function renderPlay(root, state, handlers) {
  const round = state.rounds[state.roundIndex];
  const total = state.rounds.length;
  const letters = secretRevealed(state);
  const active = state.activeClue;
  root.innerHTML = `
    ${topbar(state, total)}
    <div class="card">
      <p class="clue"><small>THE SECRET WORD</small></p>
      ${secretStrip(letters)}
      <div class="clues">
        ${round.clues.map((c, i) => {
          const solved = state.solvedClues.has(i);
          const isActive = i === active && !solved;
          return `<div class="cluerow ${solved ? 'solved' : ''} ${isActive ? 'active' : ''}" data-clue="${i}">
            <span class="cluenum">${i + 1}</span>
            <span class="cluetext">${c.clue}</span>
            <span class="clueblanks">${solved ? c.answer : blanksFor(c.answer)}</span>
            ${solved ? '<span class="cluecheck">✓</span>' : ''}
          </div>`;
        }).join('')}
      </div>
      <div class="answerrow">
        <input id="clueInput" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ANSWER CLUE #${active + 1}" aria-label="Answer for the active clue">
        <button class="guessbtn" id="clueBtn">ANSWER</button>
      </div>
      <div class="guessrow">
        <input id="secretInput" type="text" maxlength="${round.secret.length}" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="GUESS THE SECRET WORD" aria-label="Your guess for the secret word">
        <button class="guessbtn secretbtn" id="secretBtn">GUESS THE SECRET</button>
        <button class="skipbtn" id="skipBtn">SKIP</button>
      </div>
      <div class="banner ${state.messageKind}" id="banner">${state.message}</div>
    </div>
    <div class="progress">${state.rounds.map((_, i) => {
      const cls = i < state.roundIndex
        ? (state.history[i] && state.history[i].skipped ? 'skipped' : 'done')
        : (i === state.roundIndex ? 'current' : '');
      return `<span class="dot ${cls}"></span>`;
    }).join('')}</div>
    <p class="streakline">STREAK <b>×${state.streak}</b> &nbsp;·&nbsp; BEST <b>×${state.bestStreak}</b> &nbsp;·&nbsp; CRACKED <b>${state.solved}/${total}</b></p>`;
  root.querySelectorAll('.cluerow').forEach((row) => {
    row.addEventListener('click', () => handlers.onSelect(Number(row.dataset.clue)));
  });
  const clueInput = root.querySelector('#clueInput');
  const submitClue = () => handlers.onAnswer(active, clueInput.value);
  root.querySelector('#clueBtn').addEventListener('click', submitClue);
  clueInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitClue(); });
  const secretInput = root.querySelector('#secretInput');
  const submitSecret = () => handlers.onGuessSecret(secretInput.value);
  root.querySelector('#secretBtn').addEventListener('click', submitSecret);
  secretInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitSecret(); });
  root.querySelector('#skipBtn').addEventListener('click', handlers.onSkip);
  clueInput.focus();
}

export function renderEnd(root, state, onAgain) {
  const total = state.rounds.length;
  const rows = state.history.map((h, i) => `<tr class="${h.skipped ? 'skipped' : ''}">
      <td>${i + 1}</td><td>${h.secret}</td><td>${h.skipped ? 'given up — the secret stayed hidden' : `${h.cluesSolved}/${h.cluesTotal} clues, ${h.wrong} wrong guess${h.wrong === 1 ? '' : 'es'}`}</td>
      <td class="pts">+${h.points}</td></tr>`).join('');
  root.innerHTML = `
    <div class="card end">
      <h1>THE CODEBOOK CLOSES</h1>
      <p class="rank">Your rank: ${rankTitle(state.solved)}</p>
      <p class="bigscore">${state.score} pts</p>
      <p class="sub">${state.solved} of ${total} secret words cracked · best streak ×${state.bestStreak}</p>
      <table class="results">
        <tr><th>#</th><th>SECRET</th><th>HOW IT WAS CRACKED</th><th style="text-align:right">PTS</th></tr>
        ${rows}
      </table>
      <button class="bigbtn" id="againBtn">PLAY AGAIN</button>
      <p class="sample">Six new secrets are waiting in the codebook — same trick, fresh words.</p>
    </div>`;
  root.querySelector('#againBtn').addEventListener('click', onAgain);
  root.querySelector('#againBtn').focus();
}
