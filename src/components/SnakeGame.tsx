import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food spawned on snake
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    onScoreChange(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check wall collisions
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        setIsPaused(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPaused(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreChange(newScore);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, score, onScoreChange, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(prev => !prev); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !gameOver) {
      gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, gameOver]);

  return (
    <div className="relative w-full aspect-square max-w-[500px] border-4 border-cyan-500/30 rounded-xl overflow-hidden bg-black/80 backdrop-blur-sm shadow-[0_0_20px_rgba(6,182,212,0.2)]">
      {/* Grid Background */}
      <div 
        className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-10"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-cyan-500/20" />
        ))}
      </div>

      {/* Snake & Food */}
      {snake.map((segment, i) => (
        <motion.div
          key={`${i}-${segment.x}-${segment.y}`}
          id={`snake-segment-${i}`}
          className={`absolute w-[5%] h-[5%] rounded-sm ${i === 0 ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]' : 'bg-cyan-500/80 shadow-[0_0_5px_#06b6d4]'}`}
          style={{
            left: `${(segment.x / GRID_SIZE) * 100}%`,
            top: `${(segment.y / GRID_SIZE) * 100}%`,
          }}
          initial={false}
          animate={{ scale: 1 }}
        />
      ))}

      <motion.div
        id="snake-food"
        className="absolute w-[5%] h-[5%] bg-fuchsia-500 rounded-full shadow-[0_0_15px_#d946ef]"
        style={{
          left: `${(food.x / GRID_SIZE) * 100}%`,
          top: `${(food.y / GRID_SIZE) * 100}%`,
          backgroundColor: '#d946ef'
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
      />

      <AnimatePresence>
        {(gameOver || isPaused) && (
          <motion.div
            id="game-overlay"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {gameOver ? (
              <>
                <h2 className="text-4xl font-bold text-fuchsia-500 mb-4 animate-pulse drop-shadow-[0_0_10px_#d946ef]">GAME OVER</h2>
                <p className="text-cyan-400 text-xl mb-6">Final Score: {score}</p>
                <button
                  id="restart-button"
                  onClick={resetGame}
                  className="px-8 py-3 bg-cyan-500/20 border-2 border-cyan-400 text-cyan-400 rounded-full hover:bg-cyan-500/40 transition-all font-bold tracking-widest uppercase text-sm shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                >
                  Try Again
                </button>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold text-cyan-400 mb-6 tracking-widest">PAUSED</h2>
                <button
                  id="resume-button"
                  onClick={() => setIsPaused(false)}
                  className="px-8 py-3 bg-cyan-500/20 border-2 border-cyan-400 text-cyan-400 rounded-full hover:bg-cyan-500/40 transition-all font-bold tracking-widest uppercase text-sm"
                >
                  Resume [Space]
                </button>
                <p className="mt-4 text-gray-500 text-xs italic">Use Arrow Keys to Navigate</p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
