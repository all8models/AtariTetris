let audioCtx;
const buffers = {};

export function initAudio() {
  // Web Audio API context should ideally be created after user interaction
  // We'll initialize it properly on the first user interaction (like pressing Start)
  document.addEventListener('click', resumeAudioContext, { once: true });
  document.addEventListener('keydown', resumeAudioContext, { once: true });
}

function resumeAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    // Load sounds here if needed. 
    // In a real scenario we'd fetch actual mp3/wav files.
    // For this prototype, we'll synthesize simple sounds instead of requiring assets.
  } else if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// Simple synthesizer for retro sound effects
function playTone(freq, type, duration, vol = 0.1) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

export function playLineClear() {
  playTone(880, 'square', 0.1, 0.2); // High beep
  setTimeout(() => playTone(1760, 'square', 0.2, 0.2), 100); // Higher beep
}

export function playHardDrop() {
  playTone(200, 'sawtooth', 0.1, 0.1); // Thud
}

export function playGameOver() {
  playTone(400, 'square', 0.3, 0.2);
  setTimeout(() => playTone(300, 'square', 0.3, 0.2), 300);
  setTimeout(() => playTone(200, 'square', 0.5, 0.2), 600);
}

// Very basic BGM loop synthesizer using simple notes
let bgmOsc;
let bgmGain;
let bgmInterval;

const melody = [
  // Tetris Theme A (Korobeiniki) simplified
  659, 494, 523, 587, 523, 494, 440, 440, 523, 659, 587, 523, 494, 523, 587, 659, 523, 440, 440,
];
let noteIndex = 0;

export function playBGM() {
  if (!audioCtx) resumeAudioContext();
  if (bgmInterval) return;
  
  bgmInterval = setInterval(() => {
    if (!audioCtx || audioCtx.state !== 'running') return;
    const freq = melody[noteIndex];
    if (freq) {
      playTone(freq, 'square', 0.2, 0.05); // low volume bgm
    }
    noteIndex = (noteIndex + 1) % melody.length;
  }, 400); // 150 BPM approx
}

export function stopBGM() {
  clearInterval(bgmInterval);
  bgmInterval = null;
  noteIndex = 0;
}
