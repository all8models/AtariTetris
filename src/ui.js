import { setupRender, drawNextPiece } from './render.js';
import { playLineClear, playHardDrop, playGameOver, playBGM, stopBGM } from './sound.js';

export function setupUI(game) {
  const scoreEl = document.getElementById('score');
  const levelEl = document.getElementById('level');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const gameOverOverlay = document.getElementById('gameOverOverlay');
  const finalScoreEl = document.getElementById('finalScore');
  const restartBtn = document.getElementById('restartBtn');
  const difficultySelect = document.getElementById('difficultySelect');

  const renderer = setupRender(game, 'gameCanvas');

  // Override game pieceHardDrop to add sound
  const originalHardDrop = game.pieceHardDrop;
  game.pieceHardDrop = function() {
    originalHardDrop();
    playHardDrop();
  };

  game.onScoreChange = () => {
    scoreEl.innerText = game.score;
    levelEl.innerText = game.level;
  };

  game.onNextPiece = (type) => {
    drawNextPiece(type, 'nextCanvas');
  };

  game.onLineClear = () => {
    playLineClear();
  };

  game.onGameOver = () => {
    renderer.stop();
    stopBGM();
    playGameOver();
    finalScoreEl.innerText = game.score;
    gameOverOverlay.classList.remove('hidden');
  };

  startBtn.addEventListener('click', () => {
    startBtn.blur(); // remove focus so spacebar doesn't trigger it again
    if (game.isGameOver || !game.currentPiece) {
      const difficulty = difficultySelect.value;
      game.reset(difficulty);
      gameOverOverlay.classList.add('hidden');
    }
    game.isPaused = false;
    renderer.start();
    playBGM();
  });

  pauseBtn.addEventListener('click', () => {
    pauseBtn.blur();
    if (game.isGameOver) return;
    
    game.isPaused = !game.isPaused;
    if (game.isPaused) {
      stopBGM();
    } else {
      playBGM();
    }
  });

  restartBtn.addEventListener('click', () => {
    restartBtn.blur();
    gameOverOverlay.classList.add('hidden');
    const difficulty = difficultySelect.value;
    game.reset(difficulty);
    game.isPaused = false;
    renderer.start();
    playBGM();
  });

  // Initial setup display
  game.onScoreChange();
}
