const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 10, y: 10 }];
let food = getRandomFood();
let dx = 0;
let dy = 0;
let score = 0;
function getRandomFood() {
  return { x: Math.floor(Math.random() * tileCount), y: Math.floor(Math.random() * tileCount) };
}
document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowLeft': if (dx !== 1) { dx = -1; dy = 0; } break;
    case 'ArrowUp': if (dy !== 1) { dx = 0; dy = -1; } break;
    case 'ArrowRight': if (dx !== -1) { dx = 1; dy = 0; } break;
    case 'ArrowDown': if (dy !== -1) { dx = 0; dy = 1; } break;
  }
});
function drawGame() {
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  snake.forEach(segment => {
    ctx.fillStyle = 'lime';
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
  });
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };
  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreElement.textContent = `Score: ${score}`;
    food = getRandomFood();
  } else {
    snake.pop();
  }
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount ||
      snake.slice(1).some(segment => segment.x === head.x && segment.y === head.y)) {
    alert(`Game Over! Score: ${score}`);
    snake = [{ x: 10, y: 10 }];
    food = getRandomFood();
    dx = 0;
    dy = 0;
    score = 0;
    scoreElement.textContent = `Score: ${score}`;
  }
  setTimeout(drawGame, 100);
}
drawGame();
