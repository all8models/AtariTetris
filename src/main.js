// CSS is included in index.html
import { initGame } from './gameEngine.js';
import { setupUI } from './ui.js';
import { setupInput } from './input.js';
import { initAudio } from './sound.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize modules
  initAudio();
  const game = initGame();
  setupUI(game);
  setupInput(game);
});
