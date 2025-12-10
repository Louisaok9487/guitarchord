import React from 'react';
import { ChordResult } from '../types';

interface ChordDisplayProps {
  results: ChordResult[];
  hasInput: boolean;
}

const ChordDisplay: React.FC<ChordDisplayProps> = ({ results, hasInput }) => {
  if (!hasInput) {
    return (
      <div className="text-center p-8 bg-gray-900 rounded-xl border border-gray-800">
        <h2 className="text-2xl font-light text-gray-400 mb-2">Ready to Jam?</h2>
        <p className="text-gray-500">Click on the fretboard above to place your fingers.</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center p-8 bg-gray-900 rounded-xl border border-gray-800">
        <h2 className="text-xl font-bold text-gray-300 mb-2">Unknown Chord</h2>
        <p className="text-gray-500">Try adding more notes or checking your finger placement.</p>
      </div>
    );
  }

  // Primary result is the first one (sorted by complexity)
  const primary = results[0];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Primary Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 shadow-2xl">
        <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg className="w-32 h-32 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center text-center gap-2">
            <span className="block text-sm font-semibold text-blue-400 uppercase tracking-wider">Identified Chord</span>
            <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 tracking-tight">
                {primary.displayName}
            </h1>
            <p className="text-xl text-gray-400 font-light mt-2">
                {primary.notes.join(' - ')}
            </p>
        </div>
      </div>
    </div>
  );
};

export default ChordDisplay;