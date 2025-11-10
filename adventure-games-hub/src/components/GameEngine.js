import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const GameEngine = () => {
  const canvasRef = useRef(null);
  const { gameId } = useParams();
  const navigate = useNavigate();
  const { updateScore } = useAuth();
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const gameLoopRef = useRef(null);
  const keysRef = useRef({});

  const games = {
    1: { name: 'Endless Runner', render: renderEndlessRunner },
    2: { name: 'Parkour Master', render: renderParkourMaster },
    3: { name: 'Obstacle Course', render: renderObstacleCourse },
    4: { name: 'Speed Racer', render: renderSpeedRacer },
    5: { name: 'Drift King', render: renderDriftKing },
    6: { name: 'Traffic Dodger', render: renderTrafficDodger },
    7: { name: 'Platform Hero', render: renderPlatformHero },
    8: { name: 'Space Shooter', render: renderSpaceShooter },
    9: { name: 'Maze Runner', render: renderMazeRunner },
    10: { name: 'Sky Jumper', render: renderSkyJumper },
    11: { name: 'Cave Explorer', render: renderCaveExplorer },
    12: { name: 'Jungle Run', render: renderJungleRun },
    13: { name: 'Desert Dash', render: renderDesertDash },
    14: { name: 'Mountain Climber', render: renderMountainClimber },
    15: { name: 'Ocean Surfer', render: renderOceanSurfer },
  };

  const currentGame = games[gameId];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    const handleKeyDown = (e) => {
      keysRef.current[e.key] = true;
      if (e.key === ' ') e.preventDefault();
    };

    const handleKeyUp = (e) => {
      keysRef.current[e.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    if (currentGame) {
      currentGame.render(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameId, gameOver]);

  useEffect(() => {
    if (gameOver && score > highScore) {
      setHighScore(score);
      updateScore(gameId, score);
    }
  }, [gameOver, score, highScore, gameId, updateScore]);

  const restartGame = () => {
    setScore(0);
    setGameOver(false);
    keysRef.current = {};
  };

  const backToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 flex flex-col items-center justify-center p-4">
      <div className="mb-4 flex justify-between items-center w-full max-w-4xl">
        <button
          onClick={backToDashboard}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold transition duration-200"
        >
          ← Back to Dashboard
        </button>
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold">{currentGame?.name}</h2>
          <p className="text-sm text-gray-300">Use Arrow Keys or WASD to play</p>
        </div>
        <div className="text-white text-right">
          <div className="text-xl font-bold">Score: {score}</div>
          {highScore > 0 && <div className="text-sm text-yellow-400">Best: {highScore}</div>}
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          className="border-4 border-white rounded-lg shadow-2xl bg-black"
        />
        
        {gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center rounded-lg">
            <div className="text-center text-white p-8">
              <h3 className="text-4xl font-bold mb-4">Game Over!</h3>
              <p className="text-2xl mb-2">Final Score: {score}</p>
              {score > highScore && <p className="text-yellow-400 mb-6">New High Score! 🎉</p>}
              <div className="space-x-4">
                <button
                  onClick={restartGame}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition duration-200"
                >
                  Play Again
                </button>
                <button
                  onClick={backToDashboard}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition duration-200"
                >
                  Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 text-white text-center bg-black bg-opacity-50 rounded-lg p-4 max-w-4xl">
        <p className="text-sm">
          <span className="font-bold">Controls:</span> Arrow Keys or WASD to move • Space to jump/shoot • Avoid obstacles and collect points!
        </p>
      </div>
    </div>
  );
};

// Game 1: Endless Runner
function renderEndlessRunner(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 100, y: 400, width: 40, height: 60, velocityY: 0, jumping: false };
  const obstacles = [];
  let frameCount = 0;
  let currentScore = 0;

  const gravity = 0.8;
  const jumpPower = -15;

  function gameLoop() {
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ground
    ctx.fillStyle = '#16213e';
    ctx.fillRect(0, 460, canvas.width, 140);

    // Player
    if (keysRef.current[' '] || keysRef.current['ArrowUp'] || keysRef.current['w']) {
      if (!player.jumping) {
        player.velocityY = jumpPower;
        player.jumping = true;
      }
    }

    player.velocityY += gravity;
    player.y += player.velocityY;

    if (player.y >= 400) {
      player.y = 400;
      player.velocityY = 0;
      player.jumping = false;
    }

    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Obstacles
    if (frameCount % 90 === 0) {
      obstacles.push({ x: canvas.width, y: 420, width: 30, height: 40 });
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= 5;

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

      // Collision
      if (
        player.x < obs.x + obs.width &&
        player.x + player.width > obs.x &&
        player.y < obs.y + obs.height &&
        player.y + player.height > obs.y
      ) {
        setGameOver(true);
        return;
      }

      if (obs.x + obs.width < 0) {
        obstacles.splice(i, 1);
        currentScore += 10;
        setScore(currentScore);
      }
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 2: Parkour Master
function renderParkourMaster(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 100, y: 400, width: 35, height: 55, velocityY: 0, velocityX: 0 };
  const platforms = [
    { x: 0, y: 550, width: 200, height: 50 },
    { x: 250, y: 450, width: 150, height: 20 },
    { x: 450, y: 350, width: 150, height: 20 },
    { x: 650, y: 250, width: 150, height: 20 },
  ];
  let currentScore = 0;
  let frameCount = 0;

  function gameLoop() {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) player.velocityX = -5;
    else if (keysRef.current['ArrowRight'] || keysRef.current['d']) player.velocityX = 5;
    else player.velocityX = 0;

    if ((keysRef.current[' '] || keysRef.current['ArrowUp'] || keysRef.current['w']) && player.velocityY === 0) {
      player.velocityY = -12;
    }

    player.velocityY += 0.6;
    player.x += player.velocityX;
    player.y += player.velocityY;

    // Boundaries
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;

    // Platform collision
    let onPlatform = false;
    platforms.forEach(plat => {
      if (
        player.x < plat.x + plat.width &&
        player.x + player.width > plat.x &&
        player.y + player.height >= plat.y &&
        player.y + player.height <= plat.y + 20 &&
        player.velocityY >= 0
      ) {
        player.y = plat.y - player.height;
        player.velocityY = 0;
        onPlatform = true;
      }

      ctx.fillStyle = '#8b5cf6';
      ctx.fillRect(plat.x, plat.y, plat.width, plat.height);
    });

    // Game over if fall
    if (player.y > canvas.height) {
      setGameOver(true);
      return;
    }

    // Player
    ctx.fillStyle = '#10b981';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    frameCount++;
    if (frameCount % 60 === 0) {
      currentScore += 5;
      setScore(currentScore);
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 3: Obstacle Course
function renderObstacleCourse(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 50, y: 500, width: 30, height: 30, velocityY: 0 };
  const obstacles = [];
  let frameCount = 0;
  let currentScore = 0;

  function gameLoop() {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ground
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 530, canvas.width, 70);

    // Player movement
    if (keysRef.current[' '] && player.y >= 500) {
      player.velocityY = -13;
    }

    player.velocityY += 0.7;
    player.y += player.velocityY;

    if (player.y >= 500) {
      player.y = 500;
      player.velocityY = 0;
    }

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Obstacles
    if (frameCount % 100 === 0) {
      const height = Math.random() > 0.5 ? 50 : 80;
      obstacles.push({ x: canvas.width, y: 530 - height, width: 25, height });
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= 4;

      ctx.fillStyle = '#dc2626';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

      if (
        player.x < obs.x + obs.width &&
        player.x + player.width > obs.x &&
        player.y < obs.y + obs.height &&
        player.y + player.height > obs.y
      ) {
        setGameOver(true);
        return;
      }

      if (obs.x + obs.width < 0) {
        obstacles.splice(i, 1);
        currentScore += 15;
        setScore(currentScore);
      }
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 4: Speed Racer
function renderSpeedRacer(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const car = { x: 350, y: 450, width: 40, height: 70, speed: 6 };
  const lanes = [250, 350, 450];
  const obstacles = [];
  let frameCount = 0;
  let currentScore = 0;

  function gameLoop() {
    ctx.fillStyle = '#374151';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Road
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(200, 0, 400, canvas.height);

    // Lane markers
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.setLineDash([20, 15]);
    for (let i = 0; i < canvas.height; i += 40) {
      ctx.beginPath();
      ctx.moveTo(300, i - (frameCount % 40));
      ctx.lineTo(300, i + 20 - (frameCount % 40));
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(500, i - (frameCount % 40));
      ctx.lineTo(500, i + 20 - (frameCount % 40));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Car controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) {
      const currentLane = lanes.indexOf(car.x);
      if (currentLane > 0) car.x = lanes[currentLane - 1];
      keysRef.current['ArrowLeft'] = false;
      keysRef.current['a'] = false;
    }
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) {
      const currentLane = lanes.indexOf(car.x);
      if (currentLane < lanes.length - 1) car.x = lanes[currentLane + 1];
      keysRef.current['ArrowRight'] = false;
      keysRef.current['d'] = false;
    }

    // Player car
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(car.x, car.y, car.width, car.height);

    // Obstacles
    if (frameCount % 80 === 0) {
      const lane = lanes[Math.floor(Math.random() * lanes.length)];
      obstacles.push({ x: lane, y: -70, width: 40, height: 70 });
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.y += 7;

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

      if (
        car.x < obs.x + obs.width &&
        car.x + car.width > obs.x &&
        car.y < obs.y + obs.height &&
        car.y + car.height > obs.y
      ) {
        setGameOver(true);
        return;
      }

      if (obs.y > canvas.height) {
        obstacles.splice(i, 1);
        currentScore += 20;
        setScore(currentScore);
      }
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 5: Drift King
function renderDriftKing(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const car = { x: 400, y: 300, angle: 0, speed: 0, drift: 0 };
  const checkpoints = [];
  let frameCount = 0;
  let currentScore = 0;

  for (let i = 0; i < 5; i++) {
    checkpoints.push({
      x: Math.random() * 600 + 100,
      y: Math.random() * 400 + 100,
      collected: false
    });
  }

  function gameLoop() {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Controls
    if (keysRef.current['ArrowUp'] || keysRef.current['w']) car.speed = Math.min(car.speed + 0.3, 8);
    else if (keysRef.current['ArrowDown'] || keysRef.current['s']) car.speed = Math.max(car.speed - 0.3, -4);
    else car.speed *= 0.95;

    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) car.angle -= 0.08;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) car.angle += 0.08;

    car.x += Math.cos(car.angle) * car.speed;
    car.y += Math.sin(car.angle) * car.speed;

    // Boundaries
    if (car.x < 20 || car.x > canvas.width - 20 || car.y < 20 || car.y > canvas.height - 20) {
      setGameOver(true);
      return;
    }

    // Checkpoints
    checkpoints.forEach(cp => {
      if (!cp.collected) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, 15, 0, Math.PI * 2);
        ctx.fill();

        const dist = Math.hypot(car.x - cp.x, car.y - cp.y);
        if (dist < 25) {
          cp.collected = true;
          currentScore += 50;
          setScore(currentScore);
        }
      }
    });

    // Car
    ctx.save();
    ctx.translate(car.x, car.y);
    ctx.rotate(car.angle);
    ctx.fillStyle = '#8b5cf6';
    ctx.fillRect(-15, -10, 30, 20);
    ctx.restore();

    frameCount++;
    if (checkpoints.every(cp => cp.collected)) {
      currentScore += 100;
      setScore(currentScore);
      setGameOver(true);
      return;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 6: Traffic Dodger
function renderTrafficDodger(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 380, y: 500, width: 40, height: 60 };
  const traffic = [];
  let frameCount = 0;
  let currentScore = 0;

  function gameLoop() {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Road
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(150, 0, 500, canvas.height);

    // Player controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) player.x -= 5;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) player.x += 5;
    if (keysRef.current['ArrowUp'] || keysRef.current['w']) player.y -= 5;
    if (keysRef.current['ArrowDown'] || keysRef.current['s']) player.y += 5;

    player.x = Math.max(150, Math.min(player.x, 610));
    player.y = Math.max(0, Math.min(player.y, 540));

    ctx.fillStyle = '#10b981';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Traffic
    if (frameCount % 60 === 0) {
      traffic.push({
        x: Math.random() * 460 + 150,
        y: -60,
        width: 40,
        height: 60,
        speed: Math.random() * 3 + 4
      });
    }

    for (let i = traffic.length - 1; i >= 0; i--) {
      const car = traffic[i];
      car.y += car.speed;

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(car.x, car.y, car.width, car.height);

      if (
        player.x < car.x + car.width &&
        player.x + player.width > car.x &&
        player.y < car.y + car.height &&
        player.y + player.height > car.y
      ) {
        setGameOver(true);
        return;
      }

      if (car.y > canvas.height) {
        traffic.splice(i, 1);
        currentScore += 10;
        setScore(currentScore);
      }
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 7: Platform Hero
function renderPlatformHero(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 50, y: 500, width: 35, height: 45, velocityX: 0, velocityY: 0 };
  const platforms = [
    { x: 0, y: 550, width: 800, height: 50 },
    { x: 150, y: 450, width: 120, height: 20 },
    { x: 350, y: 350, width: 120, height: 20 },
    { x: 550, y: 250, width: 120, height: 20 },
    { x: 700, y: 150, width: 100, height: 20 }
  ];
  const goal = { x: 730, y: 100, width: 40, height: 40 };
  let currentScore = 0;

  function gameLoop() {
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) player.velocityX = -4;
    else if (keysRef.current['ArrowRight'] || keysRef.current['d']) player.velocityX = 4;
    else player.velocityX = 0;

    if ((keysRef.current[' '] || keysRef.current['ArrowUp'] || keysRef.current['w']) && player.velocityY === 0) {
      player.velocityY = -11;
    }

    player.velocityY += 0.5;
    player.x += player.velocityX;
    player.y += player.velocityY;

    // Platform collision
    platforms.forEach(plat => {
      ctx.fillStyle = '#059669';
      ctx.fillRect(plat.x, plat.y, plat.width, plat.height);

      if (
        player.x < plat.x + plat.width &&
        player.x + player.width > plat.x &&
        player.y + player.height >= plat.y &&
        player.y + player.height <= plat.y + 15 &&
        player.velocityY >= 0
      ) {
        player.y = plat.y - player.height;
        player.velocityY = 0;
      }
    });

    // Goal
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(goal.x, goal.y, goal.width, goal.height);

    if (
      player.x < goal.x + goal.width &&
      player.x + player.width > goal.x &&
      player.y < goal.y + goal.height &&
      player.y + player.height > goal.y
    ) {
      currentScore += 500;
      setScore(currentScore);
      setGameOver(true);
      return;
    }

    // Player
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    if (player.y > canvas.height) {
      setGameOver(true);
      return;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 8: Space Shooter
function renderSpaceShooter(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 380, y: 500, width: 40, height: 50 };
  const bullets = [];
  const enemies = [];
  let frameCount = 0;
  let currentScore = 0;
  let shootCooldown = 0;

  function gameLoop() {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Stars
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 50; i++) {
      const x = (i * 137) % canvas.width;
      const y = (i * 211 + frameCount * 2) % canvas.height;
      ctx.fillRect(x, y, 2, 2);
    }

    // Player controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) player.x -= 6;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) player.x += 6;

    player.x = Math.max(0, Math.min(player.x, canvas.width - player.width));

    if ((keysRef.current[' '] || keysRef.current['ArrowUp'] || keysRef.current['w']) && shootCooldown === 0) {
      bullets.push({ x: player.x + player.width / 2 - 2, y: player.y, width: 4, height: 15 });
      shootCooldown = 15;
    }

    if (shootCooldown > 0) shootCooldown--;

    // Player
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
      const bullet = bullets[i];
      bullet.y -= 10;

      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);

      if (bullet.y < 0) bullets.splice(i, 1);
    }

    // Enemies
    if (frameCount % 60 === 0) {
      enemies.push({ x: Math.random() * (canvas.width - 40), y: -40, width: 40, height: 40 });
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
      const enemy = enemies[i];
      enemy.y += 3;

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);

      // Bullet collision
      for (let j = bullets.length - 1; j >= 0; j--) {
        const bullet = bullets[j];
        if (
          bullet.x < enemy.x + enemy.width &&
          bullet.x + bullet.width > enemy.x &&
          bullet.y < enemy.y + enemy.height &&
          bullet.y + bullet.height > enemy.y
        ) {
          enemies.splice(i, 1);
          bullets.splice(j, 1);
          currentScore += 25;
          setScore(currentScore);
          break;
        }
      }

      // Player collision
      if (
        player.x < enemy.x + enemy.width &&
        player.x + player.width > enemy.x &&
        player.y < enemy.y + enemy.height &&
        player.y + player.height > enemy.y
      ) {
        setGameOver(true);
        return;
      }

      if (enemy.y > canvas.height) enemies.splice(i, 1);
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 9: Maze Runner
function renderMazeRunner(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 20, y: 20, width: 25, height: 25 };
  const goal = { x: 750, y: 550, width: 30, height: 30 };
  const walls = [
    { x: 0, y: 0, width: 800, height: 20 },
    { x: 0, y: 0, width: 20, height: 600 },
    { x: 780, y: 0, width: 20, height: 600 },
    { x: 0, y: 580, width: 800, height: 20 },
    { x: 100, y: 100, width: 20, height: 400 },
    { x: 200, y: 200, width: 400, height: 20 },
    { x: 300, y: 300, width: 20, height: 200 },
    { x: 400, y: 100, width: 20, height: 300 },
    { x: 500, y: 200, width: 200, height: 20 },
    { x: 600, y: 300, width: 20, height: 200 }
  ];
  let currentScore = 0;
  let startTime = Date.now();

  function checkCollision(x, y) {
    return walls.some(wall =>
      x < wall.x + wall.width &&
      x + player.width > wall.x &&
      y < wall.y + wall.height &&
      y + player.height > wall.y
    );
  }

  function gameLoop() {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Controls
    const speed = 4;
    let newX = player.x;
    let newY = player.y;

    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) newX -= speed;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) newX += speed;
    if (keysRef.current['ArrowUp'] || keysRef.current['w']) newY -= speed;
    if (keysRef.current['ArrowDown'] || keysRef.current['s']) newY += speed;

    if (!checkCollision(newX, player.y)) player.x = newX;
    if (!checkCollision(player.x, newY)) player.y = newY;

    // Walls
    ctx.fillStyle = '#475569';
    walls.forEach(wall => ctx.fillRect(wall.x, wall.y, wall.width, wall.height));

    // Goal
    ctx.fillStyle = '#10b981';
    ctx.fillRect(goal.x, goal.y, goal.width, goal.height);

    // Player
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Check goal
    if (
      player.x < goal.x + goal.width &&
      player.x + player.width > goal.x &&
      player.y < goal.y + goal.height &&
      player.y + player.height > goal.y
    ) {
      const timeBonus = Math.max(0, 1000 - Math.floor((Date.now() - startTime) / 100));
      currentScore = 500 + timeBonus;
      setScore(currentScore);
      setGameOver(true);
      return;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 10: Sky Jumper
function renderSkyJumper(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 380, y: 500, width: 35, height: 35, velocityY: 0 };
  const platforms = [];
  let cameraY = 0;
  let currentScore = 0;

  for (let i = 0; i < 20; i++) {
    platforms.push({
      x: Math.random() * 700,
      y: 550 - i * 80,
      width: 100,
      height: 15
    });
  }

  function gameLoop() {
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) player.x -= 5;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) player.x += 5;

    if (player.x < 0) player.x = canvas.width;
    if (player.x > canvas.width) player.x = 0;

    player.velocityY += 0.6;
    player.y += player.velocityY;

    // Camera follow
    if (player.y < 200) {
      cameraY += 200 - player.y;
      player.y = 200;
    }

    // Platforms
    let onPlatform = false;
    platforms.forEach(plat => {
      const screenY = plat.y - cameraY;
      
      if (screenY > -20 && screenY < canvas.height) {
        ctx.fillStyle = '#10b981';
        ctx.fillRect(plat.x, screenY, plat.width, plat.height);

        if (
          player.x < plat.x + plat.width &&
          player.x + player.width > plat.x &&
          player.y + player.height >= screenY &&
          player.y + player.height <= screenY + 20 &&
          player.velocityY >= 0
        ) {
          player.velocityY = -12;
          onPlatform = true;
          currentScore = Math.floor(cameraY / 10);
          setScore(currentScore);
        }
      }
    });

    // Player
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    if (player.y > canvas.height) {
      setGameOver(true);
      return;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 11: Cave Explorer
function renderCaveExplorer(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 50, y: 300, width: 30, height: 30 };
  const gems = [];
  const obstacles = [];
  let currentScore = 0;
  let frameCount = 0;

  for (let i = 0; i < 10; i++) {
    gems.push({
      x: Math.random() * 700 + 50,
      y: Math.random() * 500 + 50,
      collected: false
    });
  }

  for (let i = 0; i < 15; i++) {
    obstacles.push({
      x: Math.random() * 700 + 50,
      y: Math.random() * 500 + 50,
      width: 40,
      height: 40
    });
  }

  function gameLoop() {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Light effect around player
    const gradient = ctx.createRadialGradient(player.x + 15, player.y + 15, 0, player.x + 15, player.y + 15, 150);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Controls
    const speed = 4;
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) player.x -= speed;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) player.x += speed;
    if (keysRef.current['ArrowUp'] || keysRef.current['w']) player.y -= speed;
    if (keysRef.current['ArrowDown'] || keysRef.current['s']) player.y += speed;

    player.x = Math.max(0, Math.min(player.x, canvas.width - player.width));
    player.y = Math.max(0, Math.min(player.y, canvas.height - player.height));

    // Gems
    gems.forEach(gem => {
      if (!gem.collected) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(gem.x, gem.y, 8, 0, Math.PI * 2);
        ctx.fill();

        const dist = Math.hypot(player.x + 15 - gem.x, player.y + 15 - gem.y);
        if (dist < 20) {
          gem.collected = true;
          currentScore += 50;
          setScore(currentScore);
        }
      }
    });

    // Obstacles
    obstacles.forEach(obs => {
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

      if (
        player.x < obs.x + obs.width &&
        player.x + player.width > obs.x &&
        player.y < obs.y + obs.height &&
        player.y + player.height > obs.y
      ) {
        setGameOver(true);
        return;
      }
    });

    // Player
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    if (gems.every(gem => gem.collected)) {
      currentScore += 200;
      setScore(currentScore);
      setGameOver(true);
      return;
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 12: Jungle Run
function renderJungleRun(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 100, y: 450, width: 35, height: 50, velocityY: 0, jumping: false };
  const obstacles = [];
  let frameCount = 0;
  let currentScore = 0;

  function gameLoop() {
    ctx.fillStyle = '#14532d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ground
    ctx.fillStyle = '#166534';
    ctx.fillRect(0, 500, canvas.width, 100);

    // Player
    if (keysRef.current[' '] || keysRef.current['ArrowUp'] || keysRef.current['w']) {
      if (!player.jumping) {
        player.velocityY = -14;
        player.jumping = true;
      }
    }

    player.velocityY += 0.7;
    player.y += player.velocityY;

    if (player.y >= 450) {
      player.y = 450;
      player.velocityY = 0;
      player.jumping = false;
    }

    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Obstacles (trees, rocks)
    if (frameCount % 85 === 0) {
      const type = Math.random() > 0.5 ? 'tree' : 'rock';
      obstacles.push({
        x: canvas.width,
        y: type === 'tree' ? 420 : 460,
        width: 30,
        height: type === 'tree' ? 80 : 40,
        type
      });
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= 6;

      ctx.fillStyle = obs.type === 'tree' ? '#15803d' : '#78716c';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

      if (
        player.x < obs.x + obs.width &&
        player.x + player.width > obs.x &&
        player.y < obs.y + obs.height &&
        player.y + player.height > obs.y
      ) {
        setGameOver(true);
        return;
      }

      if (obs.x + obs.width < 0) {
        obstacles.splice(i, 1);
        currentScore += 12;
        setScore(currentScore);
      }
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 13: Desert Dash
function renderDesertDash(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const car = { x: 350, y: 450, width: 40, height: 70 };
  const dunes = [];
  const cacti = [];
  let frameCount = 0;
  let currentScore = 0;

  function gameLoop() {
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Sand dunes background
    ctx.fillStyle = '#fde68a';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(i * 200 - (frameCount % 200), canvas.height - 50, 100, Math.PI, 0);
      ctx.fill();
    }

    // Controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) car.x -= 6;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) car.x += 6;

    car.x = Math.max(0, Math.min(car.x, canvas.width - car.width));

    // Player car
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(car.x, car.y, car.width, car.height);

    // Cacti obstacles
    if (frameCount % 90 === 0) {
      cacti.push({ x: Math.random() * 700 + 50, y: -50, width: 25, height: 50 });
    }

    for (let i = cacti.length - 1; i >= 0; i--) {
      const cactus = cacti[i];
      cactus.y += 5;

      ctx.fillStyle = '#15803d';
      ctx.fillRect(cactus.x, cactus.y, cactus.width, cactus.height);

      if (
        car.x < cactus.x + cactus.width &&
        car.x + car.width > cactus.x &&
        car.y < cactus.y + cactus.height &&
        car.y + car.height > cactus.y
      ) {
        setGameOver(true);
        return;
      }

      if (cactus.y > canvas.height) {
        cacti.splice(i, 1);
        currentScore += 15;
        setScore(currentScore);
      }
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 14: Mountain Climber
function renderMountainClimber(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const player = { x: 380, y: 500, width: 30, height: 40, velocityY: 0, climbing: false };
  const ledges = [];
  let cameraY = 0;
  let currentScore = 0;

  for (let i = 0; i < 25; i++) {
    ledges.push({
      x: Math.random() * 650 + 50,
      y: 550 - i * 70,
      width: 100,
      height: 15
    });
  }

  function gameLoop() {
    ctx.fillStyle = '#64748b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Mountain background
    ctx.fillStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(0, canvas.height);
    ctx.lineTo(200, 100);
    ctx.lineTo(400, 300);
    ctx.lineTo(600, 50);
    ctx.lineTo(800, 200);
    ctx.lineTo(800, canvas.height);
    ctx.fill();

    // Controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) player.x -= 4;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) player.x += 4;

    player.x = Math.max(0, Math.min(player.x, canvas.width - player.width));

    player.velocityY += 0.5;
    player.y += player.velocityY;

    if (player.y < 200) {
      cameraY += 200 - player.y;
      player.y = 200;
    }

    // Ledges
    ledges.forEach(ledge => {
      const screenY = ledge.y - cameraY;

      if (screenY > -20 && screenY < canvas.height) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(ledge.x, screenY, ledge.width, ledge.height);

        if (
          player.x < ledge.x + ledge.width &&
          player.x + player.width > ledge.x &&
          player.y + player.height >= screenY &&
          player.y + player.height <= screenY + 20 &&
          player.velocityY >= 0
        ) {
          player.velocityY = -10;
          currentScore = Math.floor(cameraY / 10);
          setScore(currentScore);
        }
      }
    });

    // Player
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    if (player.y > canvas.height) {
      setGameOver(true);
      return;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

// Game 15: Ocean Surfer
function renderOceanSurfer(ctx, canvas, keysRef, setScore, setGameOver, gameLoopRef) {
  const surfer = { x: 380, y: 400, width: 35, height: 50 };
  const waves = [];
  const obstacles = [];
  let frameCount = 0;
  let currentScore = 0;

  function gameLoop() {
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ocean waves
    ctx.fillStyle = '#0369a1';
    for (let i = 0; i < 10; i++) {
      const waveX = (i * 100 + frameCount * 2) % canvas.width;
      ctx.beginPath();
      ctx.arc(waveX, 450 + Math.sin(frameCount * 0.05 + i) * 20, 50, 0, Math.PI);
      ctx.fill();
    }

    // Controls
    if (keysRef.current['ArrowLeft'] || keysRef.current['a']) surfer.x -= 6;
    if (keysRef.current['ArrowRight'] || keysRef.current['d']) surfer.x += 6;
    if (keysRef.current['ArrowUp'] || keysRef.current['w']) surfer.y -= 4;
    if (keysRef.current['ArrowDown'] || keysRef.current['s']) surfer.y += 4;

    surfer.x = Math.max(0, Math.min(surfer.x, canvas.width - surfer.width));
    surfer.y = Math.max(0, Math.min(surfer.y, 500));

    // Surfer
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(surfer.x, surfer.y, surfer.width, surfer.height);

    // Obstacles (sharks, rocks)
    if (frameCount % 100 === 0) {
      obstacles.push({
        x: canvas.width,
        y: Math.random() * 400 + 50,
        width: 40,
        height: 30
      });
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= 5;

      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

      if (
        surfer.x < obs.x + obs.width &&
        surfer.x + surfer.width > obs.x &&
        surfer.y < obs.y + obs.height &&
        surfer.y + surfer.height > obs.y
      ) {
        setGameOver(true);
        return;
      }

      if (obs.x + obs.width < 0) {
        obstacles.splice(i, 1);
        currentScore += 18;
        setScore(currentScore);
      }
    }

    frameCount++;
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }

  gameLoop();
}

export default GameEngine;
