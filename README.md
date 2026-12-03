# ACROSTIC — the secret word hiding in the first letters

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Hagai17/build-a-word-game-people-want-to-play/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Hagai17/build-a-word-game-people-want-to-play/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Six clues. Six first letters. One secret word hiding in plain sight.

**The twist — the answers spell the secret.** Each round hides one secret
word. Each clue's answer begins with one of the secret's letters, in order:
solve the clues and the first letters spell the secret word right in front
of you. Three letters in, you can already smell the word — and that is the
game's whole gamble.

**Crack it early, or grind it out.** Guessing the secret word pays 100
points plus 15 for every clue you never needed — so an early guess from two
or three letters beats solving every clue first. A wrong secret guess costs
10 points and your streak. Each solved clue pays 10 points and drops its
first letter into the secret strip.

**How to play**

1. Click a clue, type its answer, press **Enter** — the clue locks green and
   its first letter drops into the secret word.
2. Type the secret word any time and press **GUESS THE SECRET**. Early
   guesses pay more; wrong guesses cost points.
3. Crack all 6 secret words (PLANET, GARDEN, HARBOR, RAINBOW, LANTERN,
   MYSTERY). Your rank at the end runs from *The Secrets Stay Hidden* to
   *Master Codebreaker*.

**Run it**

Serve `game/` with any static server and open `game/index.html` — no build
step, no network, no install.

Screenshots for the dossier are taken from the game's own shot modes
(`?shot=start|play|end`), which draw one fixed scene each.

**Files**

- `game/index.html` + `game/styles.css` — the page and its codebook look
- `game/src/main.js` — boot (normal play, or one fixed shot scene)
- `game/src/game.js` — the rules: clues, secret guesses, streaks, rounds
- `game/src/clues.js` — 6 secret words, 39 original clue-and-answer pairs
- `game/src/render.js` — the start / play / end screens
- `game/src/input.js` — clicks, keys, and screen-reader announcements
- `game/src/shots.js` — the deterministic screenshot scenes
- `main.ts` — hands the game in: copies `game/` + `screenshots/` and writes
  `dossier.json` with the vendored make.fun library

Built for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
