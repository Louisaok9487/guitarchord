import { FretState } from "../types";

// Base frequency for C2 (approx)
const C2_FREQ = 65.41; 

const getFrequency = (semitonesFromC2: number): number => {
  return C2_FREQ * Math.pow(2, semitonesFromC2 / 12);
};

let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
};

export const playNote = (frequency: number, startTime: number, duration: number = 1.5) => {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  // Use a triangle wave for a slightly softer, guitar-like basic tone than sine or square
  osc.type = 'triangle';
  osc.frequency.value = frequency;

  // Envelope for pluck sound
  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(0.3, startTime + 0.05); // Attack
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration); // Decay

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration);
};

export const strumChord = (frets: FretState, tuningOffsets: number[], speed: 'fast' | 'slow' = 'fast') => {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  const now = ctx.currentTime;
  let delay = 0;
  const delayIncrement = speed === 'fast' ? 0.05 : 0.3; // 50ms vs 300ms

  // Strum from low strings to high strings
  // Note: String Index 0 is Low E
  frets.forEach((fret, stringIndex) => {
    if (fret >= 0) {
      // Calculate pitch
      // tuningOffsets are semitones from C2
      const semitones = tuningOffsets[stringIndex] + fret;
      const freq = getFrequency(semitones);
      
      playNote(freq, now + delay);
      delay += delayIncrement; 
    }
  });
};
