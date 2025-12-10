import { CHORD_FORMULAS, INTERVAL_NAMES, NOTES_SHARP, TUNINGS } from "../constants";
import { ChordResult, NoteName } from "../types";

/**
 * Converts a string index, fret number, and current tuning to a NoteName
 */
export const getNoteAtFret = (stringIndex: number, fret: number, tuningOffsets: number[] = TUNINGS.STANDARD.offsets): NoteName | null => {
  if (fret < 0) return null;
  
  const baseOffset = tuningOffsets[stringIndex];
  const semitonesFromC = baseOffset + fret;
  const noteIndex = semitonesFromC % 12;
  return NOTES_SHARP[noteIndex];
};

/**
 * Main function to analyze the state of the fretboard
 */
export const analyzeChord = (frets: number[], tuningOffsets: number[] = TUNINGS.STANDARD.offsets): ChordResult[] => {
  // 1. Identify active notes
  const activeNotes: { note: NoteName; stringIndex: number; fret: number }[] = [];
  
  frets.forEach((fret, stringIndex) => {
    if (fret >= 0) {
      const note = getNoteAtFret(stringIndex, fret, tuningOffsets);
      if (note) {
        activeNotes.push({ note, stringIndex, fret });
      }
    }
  });

  if (activeNotes.length === 0) return [];

  // 2. Get unique pitch classes
  const uniqueNotes = Array.from(new Set(activeNotes.map(n => n.note)));
  const possibleChords: ChordResult[] = [];

  // 3. Brute force check
  uniqueNotes.forEach(root => {
    const rootIndex = NOTES_SHARP.indexOf(root);
    
    // Calculate intervals
    const currentIntervals = uniqueNotes.map(note => {
      const noteIndex = NOTES_SHARP.indexOf(note);
      let interval = (noteIndex - rootIndex + 12) % 12;
      return interval;
    }).sort((a, b) => a - b);

    // 4. Match against formulas
    CHORD_FORMULAS.forEach(formula => {
      const formulaSet = new Set(formula.intervals);
      const currentSet = new Set(currentIntervals);
      const missing = formula.intervals.filter(i => !currentSet.has(i));
      const extra = currentIntervals.filter(i => !formulaSet.has(i));

      if (missing.length === 0) {
        let complexity = 0;
        let displayName = `${root}${formula.suffix}`;

        if (extra.length > 0) {
            // Penalize extra notes heavily unless handled
             complexity += extra.length * 5;
        }

        // Determine bass note (inversion)
        // We need absolute pitch to find true bass
        const notesWithPitch = activeNotes.map(n => ({
             ...n,
             absolutePitch: tuningOffsets[n.stringIndex] + n.fret
        })).sort((a, b) => a.absolutePitch - b.absolutePitch);
        
        const bassNote = notesWithPitch[0].note;

        if (bassNote !== root) {
            displayName += `/${bassNote}`;
            complexity += 1; 
        }

        possibleChords.push({
          root,
          suffix: formula.suffix,
          displayName,
          notes: uniqueNotes,
          intervals: currentIntervals.map(i => INTERVAL_NAMES[i]),
          complexity
        });
      }
    });
  });

  return possibleChords.sort((a, b) => a.complexity - b.complexity);
};
