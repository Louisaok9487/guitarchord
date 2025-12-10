export type NoteName = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export interface Note {
  name: NoteName;
  octave?: number;
  frequency?: number;
}

export interface ChordResult {
  root: NoteName;
  suffix: string; // e.g., "m", "maj7", "sus4"
  displayName: string; // e.g., "Cm", "Cmaj7"
  notes: NoteName[];
  intervals: string[];
  complexity: number; // For sorting/ranking
}

export type StringIndex = 0 | 1 | 2 | 3 | 4 | 5; // 0 is Low E, 5 is High E

// -1 represents muted/x, >=0 represents physical fret number
export type FretState = number[]; 

export interface FretboardProps {
  frets: FretState;
  onToggleFret: (stringIndex: number, fret: number) => void;
  capo: number;
  tuning: number[];
}

export interface TuningDefinition {
  name: string;
  offsets: number[]; // Semitones from C
}
