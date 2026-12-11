import React, { useState, useEffect, useRef, useCallback } from 'react';

const COLS = 16;
const ROWS = 24;
const HIGH_SCORE_KEY = 'snake_sketch_high_score_v1';
const BG_MUSIC_DEFAULT_VOLUME = 0.55;

const INITIAL_SNAKE = [
  { x: 8, y: 12 },
  { x: 8, y: 13 },
  { x: 8, y: 14 },
];

const INITIAL_DIRECTION = { x: 0, y: -1 };

const DIFFICULTIES = [
  { id: 'slow', label: 'Повільно', speed: 150, icon: '/5.png' },
  { id: 'medium', label: 'Середньо', speed: 100, icon: '/6.png' },
  { id: 'fast', label: 'Швидко', speed: 65, icon: '/7.png' },
];

function IconPlay({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <polygon points="6,4 20,12 6,20" fill="currentColor" />
    </svg>
  );
}

function IconPause({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" />
      <rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" />
    </svg>
  );
}

function IconRotateCcw({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function IconWalls({ enabled = true, className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={enabled ? undefined : '3 3'}
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
    </svg>
  );
}

function IconVolume2({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function IconVolumeX({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function IconDifficultyFallback({ id, className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      {id === 'slow' && (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l2.5 2.5" />
        </>
      )}
      {id === 'medium' && (
        <>
          <polygon points="5,5 12,12 5,19" fill="currentColor" />
          <polygon points="13,5 20,12 13,19" fill="currentColor" />
        </>
      )}
      {id === 'fast' && (
        <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" fill="currentColor" />
      )}
    </svg>
  );
}

function IconArrowUp({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

function IconArrowDown({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

function IconArrowLeft({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

function IconArrowRight({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 block ${className}`}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function SketchBox({
  children,
  className = '',
  innerClassName = '',
  variant = 0,
  inverted = false,
}) {
  const strokeColor = inverted ? '#000000' : '#ffffff';
  const v = variant % 4;

  const paths = [
    {
      p1: 'M -4,0 L 104,0 M 100,-4 L 100,104 M 104,100 L -4,100 M 0,104 L 0,-4',
      p2: 'M -2,1.5 L 102,1.2 M 98.5,-2 L 98.8,102 M 102,98.5 L -2,98.8 M 1.5,102 L 1.2,-2',
    },
    {
      p1: 'M -4,0 L 104,0.4 M 100,-4 L 99.6,104 M 104,100 L -4,99.6 M 0,104 L 0.4,-4',
      p2: 'M -2,1.2 L 102,1.6 M 98.8,-2 L 98.4,102 M 102,98.8 L -2,98.4 M 1.2,102 L 1.6,-2',
    },
    {
      p1: 'M -4,0.4 L 104,0 M 99.6,-4 L 100,104 M 104,99.6 L -4,100 M 0.4,104 L 0,-4',
      p2: 'M -2,1.6 L 102,1.2 M 98.4,-2 L 98.8,102 M 102,98.4 L -2,98.8 M 1.6,102 L 1.2,-2',
    },
    {
      p1: 'M -4,0 L 104,0 M 100,-4 L 100,104 M 104,100 L -4,100 M 0,104 L 0,-4',
      p2: 'M -2,1.4 L 102,1.4 M 98.6,-2 L 98.6,102 M 102,98.6 L -2,98.6 M 1.4,102 L 1.4,-2',
    },
  ][v];

  return (
    <div className={`relative ${className}`}>
      <div className={`relative z-[1] ${innerClassName}`}>{children}</div>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-[2]"
        aria-hidden="true"
      >
        <path
          d={paths.p1}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.35"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
        <path
          d={paths.p2}
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeOpacity="0.85"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function getRandomFood(snakeSegments) {
  const occupiedSet = new Set(snakeSegments.map((seg) => `${seg.x}-${seg.y}`));
  const freeCells = [];

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      if (!occupiedSet.has(`${x}-${y}`)) {
        freeCells.push({ x, y });
      }
    }
  }

  if (freeCells.length === 0) {
    return { x: 0, y: 0 };
  }

  const randomIndex = Math.floor(Math.random() * freeCells.length);
  return freeCells[randomIndex];
}

function findAudioStartOffset(audioBuffer, threshold = 0.008) {
  if (!audioBuffer) return 0;
  const sampleRate = audioBuffer.sampleRate;
  const length = audioBuffer.length;
  const channels = audioBuffer.numberOfChannels;

  for (let i = 0; i < length; i++) {
    for (let ch = 0; ch < channels; ch++) {
      const data = audioBuffer.getChannelData(ch);
      if (Math.abs(data[i]) > threshold) {
        return Math.max(0, (i - Math.floor(sampleRate * 0.004)) / sampleRate);
      }
    }
  }
  return 0;
}

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(() => getRandomFood(INITIAL_SNAKE));
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      const saved = localStorage.getItem(HIGH_SCORE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [status, setStatus] = useState('idle');
  const [difficultyId, setDifficultyId] = useState('medium');
  const [wallsEnabled, setWallsEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const [foodImgError, setFoodImgError] = useState(false);
  const [headImgError, setHeadImgError] = useState(false);
  const [gameOverImgError, setGameOverImgError] = useState(false);
  const [diffIconErrors, setDiffIconErrors] = useState({});

  const audioCtxRef = useRef(null);
  const bgBufferRef = useRef(null);
  const deathBufferRef = useRef(null);
  const deathTrimOffsetRef = useRef(0);
  const bgSourceRef = useRef(null);
  const bgGainRef = useRef(null);
  const bgStopTimerRef = useRef(null);
  const fallbackBgAudioRef = useRef(null);
  const fallbackDeathAudioRef = useRef(null);
  const fallbackFadeTimerRef = useRef(null);
  const isMutedRef = useRef(false);

  const snakeRef = useRef(INITIAL_SNAKE);
  const dirRef = useRef(INITIAL_DIRECTION);
  const inputQueueRef = useRef([]);
  const foodRef = useRef(food);
  const scoreRef = useRef(0);
  const highScoreRef = useRef(highScore);
  const statusRef = useRef('idle');
  const wallsRef = useRef(true);

  const getOrCreateAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          audioCtxRef.current = new AudioCtx();
        } catch {
          audioCtxRef.current = null;
        }
      }
    }
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }, []);

  const stopBgMusicImmediate = useCallback(() => {
    if (bgStopTimerRef.current) {
      clearTimeout(bgStopTimerRef.current);
      bgStopTimerRef.current = null;
    }
    if (fallbackFadeTimerRef.current) {
      clearInterval(fallbackFadeTimerRef.current);
      fallbackFadeTimerRef.current = null;
    }
    if (bgSourceRef.current) {
      try {
        bgSourceRef.current.stop();
        bgSourceRef.current.disconnect();
      } catch {}
      bgSourceRef.current = null;
    }
    if (bgGainRef.current) {
      try {
        bgGainRef.current.disconnect();
      } catch {}
      bgGainRef.current = null;
    }
    if (fallbackBgAudioRef.current) {
      try {
        fallbackBgAudioRef.current.pause();
        fallbackBgAudioRef.current.currentTime = 0;
        fallbackBgAudioRef.current.volume = BG_MUSIC_DEFAULT_VOLUME;
      } catch {}
    }
  }, []);

  const startBgMusic = useCallback(() => {
    stopBgMusicImmediate();
    if (isMutedRef.current) return;

    const ctx = getOrCreateAudioContext();
    const buffer = bgBufferRef.current;

    if (ctx && buffer) {
      try {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(BG_MUSIC_DEFAULT_VOLUME, ctx.currentTime);

        source.connect(gainNode);
        gainNode.connect(ctx.destination);
        source.start(0);

        bgSourceRef.current = source;
        bgGainRef.current = gainNode;
        return;
      } catch {}
    }

    if (fallbackBgAudioRef.current) {
      try {
        fallbackBgAudioRef.current.volume = BG_MUSIC_DEFAULT_VOLUME;
        fallbackBgAudioRef.current.currentTime = 0;
        fallbackBgAudioRef.current.play().catch(() => {});
      } catch {}
    }
  }, [getOrCreateAudioContext, stopBgMusicImmediate]);

  const fadeOutBgMusicFast = useCallback(() => {
    const ctx = audioCtxRef.current;
    const gainNode = bgGainRef.current;
    const source = bgSourceRef.current;

    if (ctx && gainNode && source && ctx.state !== 'closed') {
      if (bgStopTimerRef.current) {
        clearTimeout(bgStopTimerRef.current);
        bgStopTimerRef.current = null;
      }
      try {
        const now = ctx.currentTime;
        const currentGain = Math.max(0.0001, gainNode.gain.value);
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(currentGain, now);
        gainNode.gain.linearRampToValueAtTime(0, now + 0.08);
      } catch {
        stopBgMusicImmediate();
        return;
      }

      bgStopTimerRef.current = setTimeout(() => {
        stopBgMusicImmediate();
      }, 90);
      return;
    }

    const fbAudio = fallbackBgAudioRef.current;
    if (fbAudio && !fbAudio.paused) {
      if (fallbackFadeTimerRef.current) {
        clearInterval(fallbackFadeTimerRef.current);
      }
      const stepMs = 16;
      const steps = 5;
      const delta = fbAudio.volume / steps;
      fallbackFadeTimerRef.current = setInterval(() => {
        try {
          if (fbAudio.volume - delta <= 0.02) {
            stopBgMusicImmediate();
          } else {
            fbAudio.volume = Math.max(0, fbAudio.volume - delta);
          }
        } catch {
          stopBgMusicImmediate();
        }
      }, stepMs);
    } else {
      stopBgMusicImmediate();
    }
  }, [stopBgMusicImmediate]);

  const playDeathSoundImmediate = useCallback(() => {
    if (isMutedRef.current) return;

    const ctx = getOrCreateAudioContext();
    const buffer = deathBufferRef.current;

    if (ctx && buffer && ctx.state !== 'closed') {
      try {
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        const safeOffset = Math.min(
          deathTrimOffsetRef.current,
          Math.max(0, buffer.duration - 0.05)
        );
        source.start(0, safeOffset);
        return;
      } catch {}
    }

    if (fallbackDeathAudioRef.current) {
      try {
        fallbackDeathAudioRef.current.currentTime = 0;
        fallbackDeathAudioRef.current.play().catch(() => {});
      } catch {}
    }
  }, [getOrCreateAudioContext]);

  useEffect(() => {
    let isCancelled = false;

    if (typeof Audio !== 'undefined') {
      try {
        const bgEl = new Audio('/1.mp3');
        bgEl.loop = true;
        bgEl.preload = 'auto';
        bgEl.volume = BG_MUSIC_DEFAULT_VOLUME;
        fallbackBgAudioRef.current = bgEl;

        const deathEl = new Audio('/2.mp3');
        deathEl.preload = 'auto';
        fallbackDeathAudioRef.current = deathEl;
      } catch {}
    }

    const ctx = getOrCreateAudioContext();
    if (ctx) {
      const loadBuffer = async (url, isDeathSound = false) => {
        try {
          const response = await fetch(url);
          if (!response.ok || isCancelled) return;
          const arrayBuffer = await response.arrayBuffer();
          if (isCancelled || !audioCtxRef.current || audioCtxRef.current.state === 'closed') {
            return;
          }
          const decoded = await audioCtxRef.current.decodeAudioData(arrayBuffer);
          if (isCancelled) return;

          if (isDeathSound) {
            deathBufferRef.current = decoded;
            deathTrimOffsetRef.current = findAudioStartOffset(decoded);
          } else {
            bgBufferRef.current = decoded;
            if (
              statusRef.current === 'playing' &&
              !isMutedRef.current &&
              !bgSourceRef.current
            ) {
              startBgMusic();
            }
          }
        } catch {}
      };

      loadBuffer('/1.mp3', false);
      loadBuffer('/2.mp3', true);
    }

    return () => {
      isCancelled = true;
      stopBgMusicImmediate();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [getOrCreateAudioContext, startBgMusic, stopBgMusicImmediate]);

  useEffect(() => {
    const unlockAudio = () => {
      getOrCreateAudioContext();
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, [getOrCreateAudioContext]);

  useEffect(() => {
    wallsRef.current = wallsEnabled;
  }, [wallsEnabled]);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (isMuted) {
      stopBgMusicImmediate();
    } else if (statusRef.current === 'playing') {
      startBgMusic();
    }
  }, [isMuted, stopBgMusicImmediate, startBgMusic]);

  const triggerGameOver = useCallback(() => {
    statusRef.current = 'gameover';
    setStatus('gameover');
    setGameOverImgError(false);

    playDeathSoundImmediate();
    fadeOutBgMusicFast();
  }, [playDeathSoundImmediate, fadeOutBgMusicFast]);

  const startGame = useCallback(() => {
    const freshFood = getRandomFood(INITIAL_SNAKE);

    snakeRef.current = INITIAL_SNAKE;
    dirRef.current = INITIAL_DIRECTION;
    inputQueueRef.current = [];
    foodRef.current = freshFood;
    scoreRef.current = 0;
    statusRef.current = 'playing';

    setSnake(INITIAL_SNAKE);
    setFood(freshFood);
    setScore(0);
    setStatus('playing');
    setHeadImgError(false);

    startBgMusic();
  }, [startBgMusic]);

  const togglePause = useCallback(() => {
    const currentStatus = statusRef.current;
    if (currentStatus === 'gameover') return;

    if (currentStatus === 'idle') {
      startGame();
      return;
    }

    const nextStatus = currentStatus === 'playing' ? 'paused' : 'playing';
    statusRef.current = nextStatus;
    setStatus(nextStatus);

    if (nextStatus === 'paused') {
      stopBgMusicImmediate();
    } else {
      startBgMusic();
    }
  }, [startGame, stopBgMusicImmediate, startBgMusic]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const enqueueDirection = useCallback(
    (newDir) => {
      const currentStatus = statusRef.current;
      if (currentStatus === 'gameover' || currentStatus === 'paused') return;

      if (currentStatus === 'idle') {
        statusRef.current = 'playing';
        setStatus('playing');
        startBgMusic();
      }

      const queue = inputQueueRef.current;
      const base = queue.length > 0 ? queue[queue.length - 1] : dirRef.current;

      const isSame = base.x === newDir.x && base.y === newDir.y;
      const isOpposite = base.x + newDir.x === 0 && base.y + newDir.y === 0;

      if (!isSame && !isOpposite && queue.length < 2) {
        queue.push(newDir);
      }
    },
    [startBgMusic]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.code) {
        case 'ArrowUp':
          e.preventDefault();
          enqueueDirection({ x: 0, y: -1 });
          break;
        case 'KeyW':
          enqueueDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          e.preventDefault();
          enqueueDirection({ x: 0, y: 1 });
          break;
        case 'KeyS':
          enqueueDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          e.preventDefault();
          enqueueDirection({ x: -1, y: 0 });
          break;
        case 'KeyA':
          enqueueDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          e.preventDefault();
          enqueueDirection({ x: 1, y: 0 });
          break;
        case 'KeyD':
          enqueueDirection({ x: 1, y: 0 });
          break;
        case 'Space':
          e.preventDefault();
          if (statusRef.current === 'gameover') {
            startGame();
          } else {
            togglePause();
          }
          break;
        case 'KeyP':
          if (statusRef.current === 'gameover') {
            startGame();
          } else {
            togglePause();
          }
          break;
        case 'Enter':
          e.preventDefault();
          if (statusRef.current === 'idle' || statusRef.current === 'gameover') {
            startGame();
          } else if (statusRef.current === 'paused') {
            togglePause();
          }
          break;
        case 'KeyR':
          startGame();
          break;
        case 'KeyM':
          toggleMute();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enqueueDirection, togglePause, startGame, toggleMute]);

  const currentDifficulty =
    DIFFICULTIES.find((d) => d.id === difficultyId) || DIFFICULTIES[1];

  useEffect(() => {
    if (status !== 'playing') return undefined;

    const timer = setInterval(() => {
      if (statusRef.current !== 'playing') return;

      if (inputQueueRef.current.length > 0) {
        dirRef.current = inputQueueRef.current.shift();
      }

      const dir = dirRef.current;
      const currentSnake = snakeRef.current;
      const head = currentSnake[0];

      let nextX = head.x + dir.x;
      let nextY = head.y + dir.y;

      if (!wallsRef.current) {
        nextX = (nextX + COLS) % COLS;
        nextY = (nextY + ROWS) % ROWS;
      } else if (nextX < 0 || nextX >= COLS || nextY < 0 || nextY >= ROWS) {
        triggerGameOver();
        return;
      }

      const newHead = { x: nextX, y: nextY };
      const currentFood = foodRef.current;
      const isEating =
        newHead.x === currentFood.x && newHead.y === currentFood.y;

      const bodyToCheck = isEating
        ? currentSnake
        : currentSnake.slice(0, currentSnake.length - 1);

      const hitSelf = bodyToCheck.some(
        (seg) => seg.x === newHead.x && seg.y === newHead.y
      );

      if (hitSelf) {
        triggerGameOver();
        return;
      }

      const nextSnake = isEating
        ? [newHead, ...currentSnake]
        : [newHead, ...currentSnake.slice(0, currentSnake.length - 1)];

      snakeRef.current = nextSnake;
      setSnake(nextSnake);

      if (isEating) {
        const nextScore = scoreRef.current + 10;
        scoreRef.current = nextScore;
        setScore(nextScore);

        if (nextScore > highScoreRef.current) {
          highScoreRef.current = nextScore;
          setHighScore(nextScore);
          try {
            localStorage.setItem(HIGH_SCORE_KEY, String(nextScore));
          } catch {}
        }

        const nextFood = getRandomFood(nextSnake);
        foodRef.current = nextFood;
        setFood(nextFood);
      }
    }, currentDifficulty.speed);

    return () => clearInterval(timer);
  }, [status, currentDifficulty.speed, triggerGameOver]);

  const getActualHeadDirection = () => {
    if (snake.length >= 2) {
      const head = snake[0];
      const neck = snake[1];
      let dx = head.x - neck.x;
      let dy = head.y - neck.y;

      if (dx > 1) dx = -1;
      else if (dx < -1) dx = 1;

      if (dy > 1) dy = -1;
      else if (dy < -1) dy = 1;

      if (dx !== 0 || dy !== 0) {
        return { x: dx, y: dy };
      }
    }
    return dirRef.current;
  };

  const actualHeadDir = getActualHeadDirection();

  const getHeadRotation = () => {
    if (actualHeadDir.y === -1) return 0;
    if (actualHeadDir.x === 1) return 90;
    if (actualHeadDir.y === 1) return 180;
    return -90;
  };

  const headRotation = getHeadRotation();

  const renderFallbackEyes = () => {
    let layout = 'flex-row justify-around items-start pt-0.5';
    if (actualHeadDir.x === 1) layout = 'flex-col justify-around items-end pr-0.5';
    if (actualHeadDir.x === -1) layout = 'flex-col justify-around items-start pl-0.5';
    if (actualHeadDir.y === 1) layout = 'flex-row justify-around items-end pb-0.5';
    if (actualHeadDir.y === -1) layout = 'flex-row justify-around items-start pt-0.5';

    return (
      <div className={`w-full h-full flex ${layout}`}>
        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-black rounded-full block" />
        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-black rounded-full block" />
      </div>
    );
  };

  const snakeLookup = new Map();
  snake.forEach((seg, idx) => {
    snakeLookup.set(`${seg.x}-${seg.y}`, idx);
  });

  return (
    <div
      style={{ backgroundImage: "url('/2.png')" }}
      className="bg-black bg-cover bg-center bg-no-repeat min-h-screen lg:h-screen w-full text-white font-mono select-none flex items-center justify-center p-4 sm:p-6 lg:overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 w-full max-w-6xl">
        <div className="shrink-0 flex items-center justify-center p-1">
          <SketchBox
            variant={0}
            className="aspect-[2/3] h-[min(85vh,730px)] bg-black/85"
            innerClassName="w-full h-full p-2 sm:p-2.5 relative"
          >
            <div
              className="w-full h-full grid bg-black/85 overflow-hidden"
              style={{
                gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: COLS * ROWS }).map((_, i) => {
                const x = i % COLS;
                const y = Math.floor(i / COLS);
                const cellKey = `${x}-${y}`;

                const segIndex = snakeLookup.get(cellKey);
                const isHead = segIndex === 0;
                const isBody = segIndex !== undefined && segIndex > 0;
                const isFood = food.x === x && food.y === y;

                return (
                  <div
                    key={cellKey}
                    className={`relative aspect-square overflow-hidden border-[0.5px] border-white/[0.06] flex items-center justify-center ${
                      isHead ? 'z-10' : ''
                    }`}
                  >
                    {isHead && (
                      <div className="w-[92%] h-[92%] aspect-square flex items-center justify-center overflow-hidden z-10">
                        {!headImgError ? (
                          <img
                            src="/4.png"
                            alt="Голова"
                            onError={() => setHeadImgError(true)}
                            style={{ transform: `rotate(${headRotation}deg)` }}
                            className="w-full h-full object-contain pointer-events-none select-none transition-transform duration-75"
                          />
                        ) : (
                          <div className="w-full h-full bg-white rounded-sm">
                            {renderFallbackEyes()}
                          </div>
                        )}
                      </div>
                    )}

                    {isBody && (
                      <div className="w-[84%] h-[84%] aspect-square bg-white/90 border border-black/40 rounded-[3px]" />
                    )}

                    {isFood && (
                      <div className="w-[86%] h-[86%] aspect-square flex items-center justify-center overflow-hidden z-10">
                        {!foodImgError ? (
                          <img
                            src="/3.png"
                            alt="Їжа"
                            onError={() => setFoodImgError(true)}
                            className="w-full h-full object-contain pointer-events-none select-none"
                          />
                        ) : (
                          <div className="w-[75%] h-[75%] aspect-square rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)] animate-pulse" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {status === 'idle' && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center z-20">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Готові до гри?
                </h2>
                <p className="text-sm text-neutral-300 max-w-xs mb-6">
                  Стрілки або <span className="text-white font-semibold">WASD</span>{' '}
                  — рух. <span className="text-white font-semibold">Пробіл</span> —
                  пауза, <span className="text-white font-semibold">R</span> — рестарт.
                </p>
                <SketchBox variant={1} inverted className="bg-white">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.currentTarget?.blur?.();
                      startGame();
                    }}
                    className="px-6 py-3 hover:bg-neutral-200 active:scale-95 text-black font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <IconPlay className="w-5 h-5" />
                    <span>Почати гру</span>
                  </button>
                </SketchBox>
              </div>
            )}

            {status === 'paused' && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center z-20">
                <h2 className="text-2xl font-bold text-white mb-2">Пауза</h2>
                <p className="text-sm text-neutral-300 mb-6">
                  Натисніть Пробіл або кнопку нижче
                </p>
                <SketchBox variant={2} inverted className="bg-white">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.currentTarget?.blur?.();
                      togglePause();
                    }}
                    className="px-6 py-3 hover:bg-neutral-200 active:scale-95 text-black font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <IconPlay className="w-5 h-5" />
                    <span>Продовжити</span>
                  </button>
                </SketchBox>
              </div>
            )}

            {status === 'gameover' && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center z-20">
                {!gameOverImgError && (
                  <div className="w-36 h-36 sm:w-44 sm:h-44 aspect-square shrink-0 flex items-center justify-center overflow-hidden mb-3">
                    <img
                      src="/8.png"
                      alt="Game Over"
                      onError={() => setGameOverImgError(true)}
                      className="w-full h-full object-contain select-none pointer-events-none"
                    />
                  </div>
                )}
                <h2 className="text-3xl font-extrabold text-white mb-2">
                  Гру закінчено
                </h2>
                <p className="text-neutral-300 text-base mb-6">
                  Фінальний рахунок:{' '}
                  <span className="text-white font-bold text-xl">{score}</span>
                </p>
                <SketchBox variant={3} inverted className="bg-white">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.currentTarget?.blur?.();
                      startGame();
                    }}
                    className="px-6 py-3 hover:bg-neutral-200 active:scale-95 text-black font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <IconRotateCcw className="w-5 h-5" />
                    <span>Грати знову</span>
                  </button>
                </SketchBox>
              </div>
            )}
          </SketchBox>
        </div>

        <div className="w-full max-w-[520px] lg:w-[520px] lg:h-[min(85vh,730px)] flex flex-col justify-between gap-4">
          <div className="grid grid-cols-2 gap-4">
            <SketchBox variant={1} className="bg-black/85 p-4 text-center">
              <div className="text-xs tracking-widest text-neutral-400 uppercase mb-1">
                РАХУНОК
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                {score}
              </div>
            </SketchBox>

            <SketchBox variant={2} className="bg-black/85 p-4 text-center">
              <div className="text-xs tracking-widest text-neutral-400 uppercase mb-1">
                РЕКОРД
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                {highScore}
              </div>
            </SketchBox>
          </div>

          <SketchBox variant={0} className="bg-black/85 p-4">
            <div className="grid grid-cols-3 gap-3">
              {DIFFICULTIES.map((item, index) => {
                const isActive = difficultyId === item.id;
                const iconFailed = Boolean(diffIconErrors[item.id]);

                return (
                  <SketchBox
                    key={item.id}
                    variant={index + 1}
                    inverted={isActive}
                    className={
                      isActive
                        ? 'bg-white text-black'
                        : 'bg-black/60 text-white hover:bg-white/10'
                    }
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.currentTarget?.blur?.();
                        setDifficultyId(item.id);
                      }}
                      className="w-full min-h-[124px] p-3 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 aspect-square shrink-0 bg-black p-1 flex items-center justify-center overflow-hidden">
                        {!iconFailed ? (
                          <img
                            src={item.icon}
                            alt={item.label}
                            onError={() =>
                              setDiffIconErrors((prev) => ({
                                ...prev,
                                [item.id]: true,
                              }))
                            }
                            className="w-full h-full object-contain select-none pointer-events-none"
                          />
                        ) : (
                          <IconDifficultyFallback
                            id={item.id}
                            className="w-10 h-10 text-white"
                          />
                        )}
                      </div>
                      <span className="text-sm sm:text-base font-bold tracking-wide">
                        {item.label}
                      </span>
                    </button>
                  </SketchBox>
                );
              })}
            </div>
          </SketchBox>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <SketchBox variant={2} className="bg-black/85">
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget?.blur?.();
                  setWallsEnabled((prev) => !prev);
                }}
                className="w-full min-h-[58px] py-3.5 px-2.5 text-sm font-semibold text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <IconWalls enabled={wallsEnabled} className="w-5 h-5" />
                <span>{wallsEnabled ? 'Стіни' : 'Без стін'}</span>
              </button>
            </SketchBox>

            <SketchBox variant={0} className="bg-black/85">
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget?.blur?.();
                  togglePause();
                }}
                disabled={status === 'gameover'}
                className="w-full min-h-[58px] py-3.5 px-2.5 text-sm font-semibold text-white hover:bg-white hover:text-black disabled:text-neutral-600 disabled:hover:bg-transparent flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {status === 'playing' ? (
                  <>
                    <IconPause className="w-5 h-5" />
                    <span>Пауза</span>
                  </>
                ) : (
                  <>
                    <IconPlay className="w-5 h-5" />
                    <span>{status === 'paused' ? 'Далі' : 'Старт'}</span>
                  </>
                )}
              </button>
            </SketchBox>

            <SketchBox variant={3} className="bg-black/85">
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget?.blur?.();
                  startGame();
                }}
                className="w-full min-h-[58px] py-3.5 px-2.5 text-sm font-semibold text-white hover:bg-white hover:text-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <IconRotateCcw className="w-5 h-5" />
                <span>Рестарт</span>
              </button>
            </SketchBox>

            <SketchBox variant={1} className="bg-black/85">
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget?.blur?.();
                  toggleMute();
                }}
                title="Звук (клавіша M)"
                className="w-full min-h-[58px] py-3.5 px-2.5 text-sm font-semibold text-white hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <IconVolumeX className="w-5 h-5" />
                    <span>Тиша</span>
                  </>
                ) : (
                  <>
                    <IconVolume2 className="w-5 h-5" />
                    <span>Звук</span>
                  </>
                )}
              </button>
            </SketchBox>
          </div>

          <div className="flex-1 flex items-center justify-center py-1">
            <div className="grid grid-cols-3 gap-3 mx-auto">
              <div />
              <SketchBox variant={0} className="bg-black/85">
                <button
                  type="button"
                  aria-label="Вгору"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.currentTarget?.blur?.();
                    enqueueDirection({ x: 0, y: -1 });
                  }}
                  className="w-[74px] h-[74px] hover:bg-white hover:text-black active:scale-95 flex items-center justify-center transition-all cursor-pointer"
                >
                  <IconArrowUp className="w-7 h-7" />
                </button>
              </SketchBox>
              <div />

              <SketchBox variant={1} className="bg-black/85">
                <button
                  type="button"
                  aria-label="Вліво"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.currentTarget?.blur?.();
                    enqueueDirection({ x: -1, y: 0 });
                  }}
                  className="w-[74px] h-[74px] hover:bg-white hover:text-black active:scale-95 flex items-center justify-center transition-all cursor-pointer"
                >
                  <IconArrowLeft className="w-7 h-7" />
                </button>
              </SketchBox>
              <SketchBox variant={2} className="bg-black/85">
                <button
                  type="button"
                  aria-label="Вниз"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.currentTarget?.blur?.();
                    enqueueDirection({ x: 0, y: 1 });
                  }}
                  className="w-[74px] h-[74px] hover:bg-white hover:text-black active:scale-95 flex items-center justify-center transition-all cursor-pointer"
                >
                  <IconArrowDown className="w-7 h-7" />
                </button>
              </SketchBox>
              <SketchBox variant={3} className="bg-black/85">
                <button
                  type="button"
                  aria-label="Вправо"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    e.currentTarget?.blur?.();
                    enqueueDirection({ x: 1, y: 0 });
                  }}
                  className="w-[74px] h-[74px] hover:bg-white hover:text-black active:scale-95 flex items-center justify-center transition-all cursor-pointer"
                >
                  <IconArrowRight className="w-7 h-7" />
                </button>
              </SketchBox>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}