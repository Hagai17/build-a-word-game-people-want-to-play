// main.js — boots ACROSTIC.
// Normal play: the six secret words in order. Screenshot mode:
// ?shot=start|play|end draws one fixed scene for the dossier.
import { setupShot } from './shots.js';
import { startGame } from './input.js';

const root = document.querySelector('#app');
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

if (shot) {
  setupShot(root, shot);
} else {
  startGame(root);
}
