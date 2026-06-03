import { BOARD_WIDTH, BOARD_HEIGHT, BLOCK_SIZE, TETROMINOES } from './gameEngine.js';

export function setupRender(game, canvasId) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext('2d');
  
  // Disable image smoothing for pixelated retro look
  ctx.imageSmoothingEnabled = false;

  // Scale context to match block size if needed. 
  // Canvas size is 300x600 in HTML, so 10 blocks x 20 blocks with BLOCK_SIZE = 30.
  // We can just draw rectangles using BLOCK_SIZE.

  function drawMatrix(matrix, offset) {
    matrix.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value !== 0) {
          // If value is a color string from the board, use it, else use piece color
          ctx.fillStyle = typeof value === 'string' ? value : game.currentPiece.color;
          // Neon glow effect can be done with shadows, but for performance, 
          // we do it in CSS or a lightweight shadow here
          ctx.shadowBlur = 10;
          ctx.shadowColor = ctx.fillStyle;
          
          ctx.fillRect((x + offset.x) * BLOCK_SIZE, (y + offset.y) * BLOCK_SIZE, BLOCK_SIZE - 1, BLOCK_SIZE - 1);
          
          // Reset shadow for inner block
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#fff';
          ctx.globalAlpha = 0.2;
          ctx.fillRect((x + offset.x) * BLOCK_SIZE, (y + offset.y) * BLOCK_SIZE, BLOCK_SIZE - 1, BLOCK_SIZE - 1);
          ctx.globalAlpha = 1.0;
        }
      });
    });
  }

  function draw() {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawMatrix(game.board, { x: 0, y: 0 });

    if (game.currentPiece) {
      drawMatrix(game.currentPiece.matrix, game.currentPiece.pos);
    }
  }

  let animationId;

  function loop(time = 0) {
    if (!game.isPaused && !game.isGameOver) {
      game.update(time);
      draw();
    } else if (game.isPaused) {
      // Draw PAUSED text
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ffcc';
      ctx.font = '20px "Press Start 2P"';
      ctx.textAlign = 'center';
      ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2);
    }
    animationId = requestAnimationFrame(loop);
  }

  function start() {
    if (!animationId) {
      game.lastTime = performance.now();
      loop();
    }
  }

  function stop() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  // Draw once initially
  draw();

  return { start, stop, draw };
}

export function drawNextPiece(nextPieceType, canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!nextPieceType) return;

  const piece = TETROMINOES[nextPieceType];
  const matrix = piece.shape;
  
  // Center piece in the 80x80 canvas
  // Block size for next piece preview could be smaller, e.g. 20
  const PREVIEW_BLOCK_SIZE = 20;
  const width = matrix[0].length * PREVIEW_BLOCK_SIZE;
  const height = matrix.length * PREVIEW_BLOCK_SIZE;
  const offsetX = (canvas.width - width) / 2;
  const offsetY = (canvas.height - height) / 2;

  matrix.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value !== 0) {
        ctx.fillStyle = piece.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = piece.color;
        
        ctx.fillRect(offsetX + x * PREVIEW_BLOCK_SIZE, offsetY + y * PREVIEW_BLOCK_SIZE, PREVIEW_BLOCK_SIZE - 1, PREVIEW_BLOCK_SIZE - 1);
        
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#fff';
        ctx.globalAlpha = 0.2;
        ctx.fillRect(offsetX + x * PREVIEW_BLOCK_SIZE, offsetY + y * PREVIEW_BLOCK_SIZE, PREVIEW_BLOCK_SIZE - 1, PREVIEW_BLOCK_SIZE - 1);
        ctx.globalAlpha = 1.0;
      }
    });
  });
}
