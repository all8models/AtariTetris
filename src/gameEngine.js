export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const BLOCK_SIZE = 30; // 30px per block

// Tetromino shapes and colors (classic colors)
export const TETROMINOES = {
  'I': { shape: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]], color: '#00ffff' },
  'J': { shape: [[1,0,0],[1,1,1],[0,0,0]], color: '#0000ff' },
  'L': { shape: [[0,0,1],[1,1,1],[0,0,0]], color: '#ff7f00' },
  'O': { shape: [[1,1],[1,1]], color: '#ffff00' },
  'S': { shape: [[0,1,1],[1,1,0],[0,0,0]], color: '#00ff00' },
  'T': { shape: [[0,1,0],[1,1,1],[0,0,0]], color: '#800080' },
  'Z': { shape: [[1,1,0],[0,1,1],[0,0,0]], color: '#ff0000' }
};

const SHAPES = Object.keys(TETROMINOES);

export function initGame() {
  const game = {
    board: Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(0)),
    score: 0,
    level: 1,
    lines: 0,
    isGameOver: false,
    isPaused: false,
    currentPiece: null,
    nextPieceType: null,
    dropInterval: 1000,
    lastTime: 0,
    dropCounter: 0,
    onScoreChange: null,
    onGameOver: null,
    onNextPiece: null,
    onLineClear: null
  };

  function getRandomShape() {
    return SHAPES[Math.floor(Math.random() * SHAPES.length)];
  }

  function spawnPiece() {
    if (!game.nextPieceType) {
      game.nextPieceType = getRandomShape();
    }
    const type = game.nextPieceType;
    game.nextPieceType = getRandomShape();
    
    if (game.onNextPiece) {
      game.onNextPiece(game.nextPieceType);
    }

    const shape = TETROMINOES[type].shape;
    game.currentPiece = {
      type,
      matrix: shape,
      pos: { x: Math.floor(BOARD_WIDTH / 2) - Math.floor(shape[0].length / 2), y: 0 },
      color: TETROMINOES[type].color
    };

    if (collide(game.board, game.currentPiece)) {
      game.isGameOver = true;
      if (game.onGameOver) game.onGameOver();
    }
  }

  function collide(board, piece) {
    const m = piece.matrix;
    const o = piece.pos;
    for (let y = 0; y < m.length; ++y) {
      for (let x = 0; x < m[y].length; ++x) {
        if (m[y][x] !== 0 &&
           (board[y + o.y] && board[y + o.y][x + o.x]) !== 0) {
          return true;
        }
      }
    }
    return false;
  }

  function merge(board, piece) {
    piece.matrix.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value !== 0) {
          board[y + piece.pos.y][x + piece.pos.x] = piece.color;
        }
      });
    });
  }

  function rotate(matrix, dir) {
    const m = matrix.map(row => [...row]);
    for (let y = 0; y < m.length; ++y) {
      for (let x = 0; x < y; ++x) {
        [m[x][y], m[y][x]] = [m[y][x], m[x][y]];
      }
    }
    if (dir > 0) {
      m.forEach(row => row.reverse());
    } else {
      m.reverse();
    }
    return m;
  }

  function pieceRotate(dir) {
    const pos = game.currentPiece.pos.x;
    let offset = 1;
    const matrix = rotate(game.currentPiece.matrix, dir);
    const originalMatrix = game.currentPiece.matrix;
    game.currentPiece.matrix = matrix;
    
    while (collide(game.board, game.currentPiece)) {
      game.currentPiece.pos.x += offset;
      offset = -(offset + (offset > 0 ? 1 : -1));
      if (offset > game.currentPiece.matrix[0].length) {
        game.currentPiece.matrix = originalMatrix;
        game.currentPiece.pos.x = pos;
        return;
      }
    }
  }

  function pieceDrop() {
    game.currentPiece.pos.y++;
    if (collide(game.board, game.currentPiece)) {
      game.currentPiece.pos.y--;
      merge(game.board, game.currentPiece);
      sweep();
      spawnPiece();
    }
    game.dropCounter = 0;
  }

  function pieceMove(dir) {
    game.currentPiece.pos.x += dir;
    if (collide(game.board, game.currentPiece)) {
      game.currentPiece.pos.x -= dir;
    }
  }

  function pieceHardDrop() {
    while (!collide(game.board, game.currentPiece)) {
      game.currentPiece.pos.y++;
    }
    game.currentPiece.pos.y--;
    merge(game.board, game.currentPiece);
    sweep();
    spawnPiece();
    game.dropCounter = 0;
  }

  function sweep() {
    let linesCleared = 0;
    outer: for (let y = game.board.length - 1; y >= 0; --y) {
      for (let x = 0; x < game.board[y].length; ++x) {
        if (game.board[y][x] === 0) {
          continue outer;
        }
      }
      const row = game.board.splice(y, 1)[0].fill(0);
      game.board.unshift(row);
      ++y;
      linesCleared++;
    }

    if (linesCleared > 0) {
      if (game.onLineClear) game.onLineClear();
      const lineScores = [0, 40, 100, 300, 1200];
      game.score += lineScores[linesCleared] * game.level;
      game.lines += linesCleared;
      game.level = Math.floor(game.lines / 10) + 1;
      
      // Calculate drop interval based on base speed and level
      const baseInterval = game.baseDropInterval || 1000;
      game.dropInterval = Math.max(100, baseInterval - (game.level - 1) * (baseInterval * 0.1));
      
      if (game.onScoreChange) game.onScoreChange();
    }
  }

  function reset(difficulty = 'medium') {
    game.board.forEach(row => row.fill(0));
    game.score = 0;
    game.level = 1;
    game.lines = 0;
    game.isGameOver = false;
    game.isPaused = false;
    
    if (difficulty === 'easy') {
      game.baseDropInterval = 1000;
    } else if (difficulty === 'hard') {
      game.baseDropInterval = 300;
    } else {
      game.baseDropInterval = 600; // medium is default
    }
    game.dropInterval = game.baseDropInterval;
    
    if (game.onScoreChange) game.onScoreChange();
    game.nextPieceType = null;
    spawnPiece();
  }

  function update(time = 0) {
    if (game.isGameOver || game.isPaused) return;

    const deltaTime = time - game.lastTime;
    game.lastTime = time;

    game.dropCounter += deltaTime;
    if (game.dropCounter > game.dropInterval) {
      pieceDrop();
    }
  }

  // Bind methods to game object
  game.spawnPiece = spawnPiece;
  game.pieceRotate = pieceRotate;
  game.pieceDrop = pieceDrop;
  game.pieceMove = pieceMove;
  game.pieceHardDrop = pieceHardDrop;
  game.reset = reset;
  game.update = update;

  return game;
}
