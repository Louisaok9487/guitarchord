import React from 'react';
import { FretboardProps } from '../types';
import { getNoteAtFret } from '../utils/chordLogic';
import { STRING_NAMES_BY_OFFSET } from '../constants';

const NUM_FRETS = 20; 
// Render from Index 5 (High E) to Index 0 (Low E)
const STRING_INDICES = [5, 4, 3, 2, 1, 0];

const Fretboard: React.FC<FretboardProps> = ({ frets, onToggleFret, capo, tuning }) => {
  
  const handleInteraction = (stringIdx: number, fret: number) => {
    // Haptic feedback for mobile devices
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(10); 
    }
    onToggleFret(stringIdx, fret);
  };

  const renderMarker = (fretNum: number) => {
    const singleDots = [3, 5, 7, 9, 15, 17, 19];
    const doubleDots = [12];

    if (singleDots.includes(fretNum)) {
      return <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gray-500 rounded-full opacity-30 pointer-events-none" />;
    }
    if (doubleDots.includes(fretNum)) {
      return (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-4 pointer-events-none">
           <div className="w-4 h-4 bg-gray-500 rounded-full opacity-30" />
           <div className="w-4 h-4 bg-gray-500 rounded-full opacity-30" />
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full overflow-x-auto fretboard-scroll pb-8 select-none touch-pan-x">
      {/* Changed to inline-flex/w-max to wrap content exactly */}
      <div className="relative inline-flex min-w-max bg-wood-900 border-y-4 border-wood-800 shadow-2xl rounded-lg my-4 pr-4">
        
        {/* The Nut */}
        {/* Removed justify-between, relying on stacked h-10 items to match fretboard rows exactly */}
        <div className={`sticky left-0 w-10 border-r-2 border-gray-600 z-30 flex flex-col py-4 shadow-lg transition-colors
            ${capo === 0 ? 'bg-[#cec2ae]' : 'bg-wood-800 opacity-90'}
        `}>
             {STRING_INDICES.map((i) => (
               <button 
                  key={`nut-${i}`}
                  onClick={() => handleInteraction(i, capo)} 
                  disabled={capo > 0} 
                  className={`group relative w-full h-10 flex items-center justify-center text-xs font-bold transition-colors
                    ${frets[i] === 0 && capo === 0 ? 'text-blue-600' : frets[i] === -1 ? 'text-red-500 opacity-50' : 'text-gray-600'}
                  `}
               >
                 <span className={(frets[i] === 0 && capo === 0) ? 'scale-125 font-black' : ''}>
                    {STRING_NAMES_BY_OFFSET(tuning[i])}
                 </span>
                 {/* Nut String Line */}
                 <div className={`absolute top-1/2 left-1/2 w-[150%] h-[1px] bg-gray-400 -z-10 transform -translate-x-1/2
                    ${i < 2 ? 'h-[2px]' : 'h-[1px]'}
                 `} />
               </button>
             ))}
        </div>

        {/* Capo Visual Indicator */}
        {capo > 0 && (
            <div 
                className="absolute top-[-8px] bottom-[-8px] w-4 bg-gray-300 rounded shadow-[0_0_10px_rgba(0,0,0,0.5)] z-40 pointer-events-none border border-gray-400 flex flex-col justify-center items-center"
                // Nut is 2.5rem wide. Frets are 4rem wide.
                // We want the capo centered in the fret space.
                // Center of Fret N = 2.5 + ((N-1) * 4) + 2 = 0.5 + (N * 4)
                style={{ left: `${0.5 + (capo * 4)}rem` }} 
            >
                <div className="w-full h-full bg-gradient-to-r from-gray-200 to-gray-400 opacity-90"></div>
                <span className="absolute -top-6 text-xs text-blue-400 font-bold tracking-widest bg-gray-900 px-1 rounded">CAPO</span>
            </div>
        )}

        {/* Fretboard Grid */}
        <div className="flex"> 
          {Array.from({ length: NUM_FRETS }).map((_, fretIndex) => {
            if (fretIndex === 0) return null; 
            
            const isBehindCapo = fretIndex < capo;

            return (
              <div key={`fret-col-${fretIndex}`} className={`relative flex-shrink-0 w-16 border-r-2 border-fret-silver 
                ${isBehindCapo ? 'bg-black/40' : 'bg-wood-800'}
              `}>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-gray-500 text-xs font-mono">
                  {fretIndex}
                </div>
                {renderMarker(fretIndex)}

                {/* Strings container - removed h-64/justify-between to allow natural stacking matching the Nut */}
                <div className="flex flex-col py-4 relative z-20">
                  {STRING_INDICES.map((stringIdx) => {
                    const isActive = frets[stringIdx] === fretIndex;
                    const noteName = isActive ? getNoteAtFret(stringIdx, fretIndex, tuning) : null;
                    
                    return (
                      <div 
                        key={`cell-${stringIdx}-${fretIndex}`}
                        className={`relative w-full h-10 flex items-center justify-center group
                            ${isBehindCapo ? 'cursor-not-allowed' : 'cursor-pointer'}
                        `}
                        onClick={() => !isBehindCapo && handleInteraction(stringIdx, fretIndex)}
                      >
                        <div className={`absolute w-[calc(100%+2px)] -left-[1px] top-1/2 transform -translate-y-1/2 transition-all duration-300
                            ${stringIdx < 2 ? 'h-[3px]' : stringIdx < 4 ? 'h-[2px]' : 'h-[1px]'}
                            ${isActive ? 'bg-blue-400 shadow-glow' : 'bg-gray-400 group-hover:bg-gray-200'}
                            ${isBehindCapo ? 'opacity-30' : ''}
                        `}></div>

                        <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 shadow-md
                          ${isActive 
                            ? 'bg-blue-600 text-white scale-100 opacity-100 shadow-glow' 
                            : 'bg-white text-black scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-40'}
                        `}>
                          {noteName}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Mute Controls */}
      <div className="absolute left-2 top-4 bottom-12 flex flex-col py-4 z-50 pointer-events-none">
         {STRING_INDICES.map((i) => {
           const fret = frets[i];
           return (
             <div key={`mute-indicator-${i}`} className="h-10 flex items-center -ml-12">
               <button 
                  className={`pointer-events-auto w-8 h-8 rounded flex items-center justify-center text-[10px] font-bold transition-colors border shadow-lg
                    ${fret === -1 
                      ? 'bg-red-900/80 border-red-500 text-red-200 shadow-[0_0_5px_rgba(239,68,68,0.5)]' 
                      : 'bg-gray-800 border-gray-600 text-gray-500 hover:bg-gray-700 hover:text-gray-300'}
                  `}
                  onClick={(e) => {
                     e.stopPropagation();
                     handleInteraction(i, -1);
                  }}
                  title="Mute String"
               >
                 X
               </button>
             </div>
           );
         })}
      </div>
    </div>
  );
};

export default Fretboard;
