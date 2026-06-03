export function setupInput(game) {
  document.addEventListener('keydown', (event) => {
    if (game.isGameOver || game.isPaused || !game.currentPiece) return;

    switch (event.code) {
      case 'ArrowLeft':
        game.pieceMove(-1);
        break;
      case 'ArrowRight':
        game.pieceMove(1);
        break;
      case 'ArrowDown':
        game.pieceDrop();
        break;
      case 'ArrowUp':
      case 'KeyX':
        game.pieceRotate(1);
        break;
      case 'KeyZ':
        game.pieceRotate(-1);
        break;
      case 'Space':
      case 'KeyC':
        // Hard drop (Space or C)
        game.pieceHardDrop();
        break;
    }
  });
}
