import { NoteName, TuningDefinition } from "./types";

export const NOTES_SHARP: NoteName[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Tuning offsets relative to C (Low C = 0)
// Standard: E2 (4), A2 (9), D3 (14), G3 (19), B3 (23), E4 (28)
export const TUNINGS: Record<string, TuningDefinition> = {
  STANDARD: { name: 'Standard', offsets: [4, 9, 14, 19, 23, 28] },
  DROP_D: { name: 'Drop D', offsets: [2, 9, 14, 19, 23, 28] },
  DADGAD: { name: 'DADGAD', offsets: [2, 9, 14, 19, 21, 26] },
  OPEN_G: { name: 'Open G', offsets: [2, 7, 14, 19, 23, 26] }, // D G D G B D
  OPEN_E: { name: 'Open E', offsets: [4, 11, 16, 20, 23, 28] }, // E B E G# B E
  HALF_STEP_DOWN: { name: '1/2 Step Down', offsets: [3, 8, 13, 18, 22, 27] },
};

export const STRING_NAMES_BY_OFFSET = (offset: number): string => {
   // Calculate note name from offset
   return NOTES_SHARP[offset % 12];
};

export const INTERVAL_NAMES: { [key: number]: string } = {
  0: 'Root',
  1: 'm2',
  2: 'M2',
  3: 'm3',
  4: 'M3',
  5: 'P4',
  6: 'd5',
  7: 'P5',
  8: 'm6',
  9: 'M6',
  10: 'm7',
  11: 'M7'
};

export const CHORD_FORMULAS: { suffix: string; name: string; intervals: number[] }[] = [
  { suffix: '', name: 'Major', intervals: [0, 4, 7] },
  { suffix: 'm', name: 'Minor', intervals: [0, 3, 7] },
  { suffix: '5', name: 'Power Chord', intervals: [0, 7] },
  { suffix: 'dim', name: 'Diminished', intervals: [0, 3, 6] },
  { suffix: 'aug', name: 'Augmented', intervals: [0, 4, 8] },
  { suffix: 'sus2', name: 'Suspended 2nd', intervals: [0, 2, 7] },
  { suffix: 'sus4', name: 'Suspended 4th', intervals: [0, 5, 7] },
  { suffix: '7', name: 'Dominant 7th', intervals: [0, 4, 7, 10] },
  { suffix: 'maj7', name: 'Major 7th', intervals: [0, 4, 7, 11] },
  { suffix: 'm7', name: 'Minor 7th', intervals: [0, 3, 7, 10] },
  { suffix: '6', name: 'Major 6th', intervals: [0, 4, 7, 9] },
  { suffix: 'm6', name: 'Minor 6th', intervals: [0, 3, 7, 9] },
  { suffix: 'add9', name: 'Add 9', intervals: [0, 4, 7, 2] },
  { suffix: '9', name: 'Dominant 9th', intervals: [0, 4, 7, 10, 2] },
];

// Basic shapes for Reverse Library (Standard Tuning assumed for simplicity in this V1)
// These are relative to the nut (0 = open, -1 = muted)
export const COMMON_SHAPES: { [key: string]: { [key: string]: number[] } } = {
  'C': {
    '': [-1, 3, 2, 0, 1, 0],       // C Major
    'm': [-1, 3, 5, 5, 4, 3],      // Cm (Barre 3)
    '7': [-1, 3, 2, 3, 1, 0],      // C7
    'maj7': [-1, 3, 2, 0, 0, 0],   // Cmaj7
    'm7': [-1, 3, 5, 3, 4, 3],     // Cm7 (Barre 3)
    'sus4': [-1, 3, 3, 0, 1, 1],   // Csus4 (Simplified)
    'sus2': [-1, 3, 0, 0, 1, -1],  // Csus2
    'add9': [-1, 3, 2, 0, 3, 0],   // Cadd9
  },
  'D': {
    '': [-1, -1, 0, 2, 3, 2],      // D Major
    'm': [-1, -1, 0, 2, 3, 1],     // Dm
    '7': [-1, -1, 0, 2, 1, 2],     // D7
    'maj7': [-1, -1, 0, 2, 2, 2],  // Dmaj7
    'm7': [-1, -1, 0, 2, 1, 1],    // Dm7
    'sus4': [-1, -1, 0, 2, 3, 3],  // Dsus4
    'sus2': [-1, -1, 0, 2, 3, 0],  // Dsus2
    '6': [-1, -1, 0, 2, 0, 2],     // D6
  },
  'E': {
    '': [0, 2, 2, 1, 0, 0],        // E Major
    'm': [0, 2, 2, 0, 0, 0],       // Em
    '7': [0, 2, 0, 1, 0, 0],       // E7
    'maj7': [0, 2, 1, 1, 0, 0],    // Emaj7
    'm7': [0, 2, 0, 0, 0, 0],      // Em7
    'sus4': [0, 2, 2, 2, 0, 0],    // Esus4
  },
  'F': {
    '': [1, 3, 3, 2, 1, 1],        // F Major (Barre 1)
    'm': [1, 3, 3, 1, 1, 1],       // Fm (Barre 1)
    '7': [1, 3, 1, 2, 1, 1],       // F7
    'maj7': [-1, 3, 3, 2, 1, 0],   // Fmaj7 (Easy)
    'm7': [1, 3, 1, 1, 1, 1],      // Fm7
    'sus4': [1, 3, 3, 3, 1, 1],    // Fsus4
    'sus2': [-1, -1, 3, 0, 1, 1],  // Fsus2
  },
  'G': {
    '': [3, 2, 0, 0, 0, 3],        // G Major
    'm': [3, 5, 5, 3, 3, 3],       // Gm (Barre 3)
    '7': [3, 2, 0, 0, 0, 1],       // G7
    'maj7': [3, 2, 0, 0, 0, 2],    // Gmaj7
    'm7': [3, 5, 3, 3, 3, 3],      // Gm7 (Barre 3)
    'sus4': [3, 2, 0, 0, 1, 3],    // Gsus4
    'sus2': [3, 0, 0, 0, 3, 3],    // Gsus2
    'add9': [3, 2, 0, 2, 0, 3],    // Gadd9
  },
  'A': {
    '': [-1, 0, 2, 2, 2, 0],       // A Major
    'm': [-1, 0, 2, 2, 1, 0],      // Am
    '7': [-1, 0, 2, 0, 2, 0],      // A7
    'maj7': [-1, 0, 2, 1, 2, 0],   // Amaj7
    'm7': [-1, 0, 2, 0, 1, 0],     // Am7
    'sus4': [-1, 0, 2, 2, 3, 0],   // Asus4
    'sus2': [-1, 0, 2, 2, 0, 0],   // Asus2
    'add9': [-1, 0, 2, 4, 2, 0],   // Aadd9
  },
  'B': {
    '': [-1, 2, 4, 4, 4, 2],       // B Major (Barre 2)
    'm': [-1, 2, 4, 4, 3, 2],      // Bm
    '7': [-1, 2, 1, 2, 0, 2],      // B7
    'maj7': [-1, 2, 4, 3, 4, 2],   // Bmaj7
    'm7': [-1, 2, 0, 2, 0, 2],     // Bm7
    'sus4': [-1, 2, 4, 4, 5, 2],   // Bsus4
    'sus2': [-1, 2, 4, 4, 2, 2],   // Bsus2
  }
};
