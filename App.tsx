import React, { useState, useMemo } from 'react';
import Fretboard from './components/Fretboard';
import ChordDisplay from './components/ChordDisplay';
import { FretState, TuningDefinition } from './types';
import { analyzeChord } from './utils/chordLogic';
import { TUNINGS, COMMON_SHAPES } from './constants';
import { strumChord } from './utils/audio';

const INITIAL_STATE: FretState = [-1, -1, -1, -1, -1, -1]; 

function App() {
  const [frets, setFrets] = useState<FretState>(INITIAL_STATE);
  const [tuningKey, setTuningKey] = useState<string>('STANDARD');
  const [capo, setCapo] = useState<number>(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  
  // For Library UI
  const [libRoot, setLibRoot] = useState<string>('C');
  const [libSuffix, setLibSuffix] = useState<string>('');

  const currentTuning: TuningDefinition = TUNINGS[tuningKey];

  const handleToggleFret = (stringIndex: number, fret: number) => {
    setFrets(prev => {
      const newFrets = [...prev];
      const currentVal = newFrets[stringIndex];
      
      if (fret === -1) {
          newFrets[stringIndex] = -1;
      } else if (currentVal === fret) {
        const openFret = capo; 
        if (fret === openFret) {
            newFrets[stringIndex] = -1; 
        } else {
            newFrets[stringIndex] = openFret; 
        }
      } else {
        newFrets[stringIndex] = fret;
      }
      return newFrets;
    });
  };

  const handleReset = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(20);
    setFrets([-1, -1, -1, -1, -1, -1]);
  };

  const handleStrumFast = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(10);
    strumChord(frets, currentTuning.offsets, 'fast');
  };

  const handleStrumSlow = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(10);
    strumChord(frets, currentTuning.offsets, 'slow');
  };

  const loadLibraryChord = () => {
      const rootData = COMMON_SHAPES[libRoot];
      if (rootData && rootData[libSuffix]) {
          const shape = rootData[libSuffix];
          
          // Clear previous state first (reset capo and board)
          setCapo(0);
          setFrets(shape);
          
          // Scroll to top to see result
          window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
          alert(`Shape ${libRoot}${libSuffix || ' Major'} not available in this version.`);
      }
  };

  const chordResults = useMemo(() => analyzeChord(frets, currentTuning.offsets), [frets, currentTuning]);
  const hasInput = frets.some(f => f !== -1);
  const primaryChordName = chordResults.length > 0 ? chordResults[0].displayName : 'Unknown';

  return (
    <div className="min-h-screen bg-[#121212] text-gray-200 flex flex-col font-sans selection:bg-blue-500 selection:text-white pb-32">
      
      {/* Header with Settings Toggle */}
      <header className="sticky top-0 z-50 py-4 px-4 bg-[#1a1a1a]/95 backdrop-blur-md border-b border-gray-800 flex justify-between items-center shadow-lg">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/20">
                <span className="font-bold text-lg text-white">#</span>
             </div>
             {/* Always visible title */}
             <h1 className="text-xl font-bold tracking-tight text-white block">Chord<span className="text-blue-500">Master</span></h1>
          </div>
          
          <div className="flex gap-2">
            <button 
                onClick={() => setIsGuideOpen(true)}
                className="w-10 h-10 rounded-lg flex items-center justify-center bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 transition-all font-bold"
                title="How to Use"
            >
                ?
            </button>

            <button 
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all
                    ${isSettingsOpen ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}
                `}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
      </header>

      {/* Guide Modal */}
      {isGuideOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
              <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl max-w-md w-full shadow-2xl relative">
                  <button 
                    onClick={() => setIsGuideOpen(false)}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                  
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="text-blue-500">#</span> Quick Guide
                  </h2>
                  
                  <ul className="space-y-4 text-gray-300">
                      <li className="flex gap-3">
                          <div className="w-6 h-6 rounded bg-blue-900/50 flex items-center justify-center text-blue-400 font-bold text-xs flex-shrink-0">1</div>
                          <div><strong className="text-white block">Tap to Play</strong> Click any string on the fretboard to place a finger. Click again to remove it.</div>
                      </li>
                      <li className="flex gap-3">
                          <div className="w-6 h-6 rounded bg-blue-900/50 flex items-center justify-center text-blue-400 font-bold text-xs flex-shrink-0">2</div>
                          <div><strong className="text-white block">Configure Board</strong> Use "Settings" to change tuning or add a Capo.</div>
                      </li>
                      <li className="flex gap-3">
                          <div className="w-6 h-6 rounded bg-blue-900/50 flex items-center justify-center text-blue-400 font-bold text-xs flex-shrink-0">3</div>
                          <div><strong className="text-white block">Quick Library</strong> Use the library at the bottom to instantly load common chord shapes.</div>
                      </li>
                      <li className="flex gap-3">
                          <div className="w-6 h-6 rounded bg-blue-900/50 flex items-center justify-center text-blue-400 font-bold text-xs flex-shrink-0">4</div>
                          <div><strong className="text-white block">Listen</strong> Use the action bar at the bottom to strum or clear the board.</div>
                      </li>
                  </ul>

                  <button 
                    onClick={() => setIsGuideOpen(false)}
                    className="w-full mt-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors"
                  >
                    Got it
                  </button>
              </div>
          </div>
      )}

      {/* Collapsible Settings Drawer - Only Tuning/Capo */}
      <div className={`overflow-hidden transition-all duration-300 ease-in-out bg-gray-900 border-b border-gray-800 ${isSettingsOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-4 md:p-6 max-w-xl mx-auto">
            <h3 className="text-gray-400 font-bold uppercase text-xs tracking-wider border-b border-gray-800 pb-2 mb-4">Board Configuration</h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-300">Tuning</label>
                    <select 
                        value={tuningKey}
                        onChange={(e) => setTuningKey(e.target.value)}
                        className="bg-gray-800 text-sm text-white border border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        {Object.keys(TUNINGS).map(k => (
                            <option key={k} value={k}>{TUNINGS[k].name}</option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-300">Capo Position</label>
                    <select 
                        value={capo} 
                        onChange={(e) => setCapo(Number(e.target.value))}
                        className="bg-gray-800 text-sm text-white border border-gray-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
                    >
                        <option value={0}>No Capo</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => (
                            <option key={n} value={n}>Fret {n}</option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center p-4">
        
        {/* Chord Display Area */}
        <section className="w-full mb-8 animate-fade-in-down">
           <ChordDisplay results={chordResults} hasInput={hasInput} />
        </section>

        {/* Fretboard Area */}
        <section className="w-full max-w-7xl mx-auto overflow-hidden">
          <div className="flex items-center justify-between mb-2 px-2">
            <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest">Fretboard</h3>
            <span className="text-[10px] text-gray-600 bg-gray-900 px-2 py-1 rounded-full">Scroll ↔</span>
          </div>
          
          <Fretboard 
            frets={frets} 
            onToggleFret={handleToggleFret} 
            capo={capo} 
            tuning={currentTuning.offsets}
          />
        </section>

        {/* Library Section - Moved to bottom as separate function */}
        <section className="w-full max-w-2xl mt-12 mb-4">
             <div className="bg-[#1e1e1e] rounded-xl border border-gray-800 shadow-xl overflow-hidden">
                 <div className="bg-gray-900/50 p-4 border-b border-gray-800 flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-blue-900/30 flex items-center justify-center">
                        <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                     </div>
                     <h3 className="text-gray-200 font-bold uppercase text-sm tracking-wider">Quick Chord Library</h3>
                 </div>
                 
                 <div className="p-4 md:p-6 space-y-5">
                    {/* Root Note Selection */}
                    <div className="space-y-2">
                        <label className="text-xs text-gray-500 uppercase font-bold">Root Note</label>
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
                            {['C','D','E','F','G','A','B'].map(r => (
                                <button 
                                    key={r}
                                    onClick={() => setLibRoot(r)}
                                    className={`flex-shrink-0 w-12 h-12 rounded-xl text-lg font-bold border transition-all snap-center
                                        ${libRoot === r 
                                            ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-900/40 scale-105' 
                                            : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white'}
                                    `}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Suffix and Load */}
                    <div className="flex gap-3">
                        <div className="flex-1 space-y-2">
                             <label className="text-xs text-gray-500 uppercase font-bold">Type</label>
                             <select 
                                className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                                value={libSuffix}
                                onChange={(e) => setLibSuffix(e.target.value)}
                            >
                                <option value="">Major</option>
                                <option value="m">Minor</option>
                                <option value="7">Dominant 7</option>
                                <option value="maj7">Major 7</option>
                                <option value="m7">Minor 7</option>
                                <option value="sus4">Sus 4</option>
                                <option value="sus2">Sus 2</option>
                                <option value="add9">Add 9</option>
                                <option value="6">Major 6</option>
                            </select>
                        </div>
                        <div className="flex flex-col justify-end">
                            <button 
                                onClick={loadLibraryChord}
                                className="h-[46px] px-8 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg text-sm font-bold shadow-lg transition-all active:scale-95 flex items-center gap-2"
                            >
                                <span>Load</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                            </button>
                        </div>
                    </div>
                 </div>
             </div>
        </section>

        {/* Footer */}
        <footer className="w-full mt-4 text-center pb-8 opacity-40 hover:opacity-100 transition-opacity duration-300">
            <div className="text-[10px] text-gray-500 flex flex-col items-center gap-1">
                <p>&copy; {new Date().getFullYear()} Louis. All rights reserved. <span className="mx-1">|</span> For educational purposes only.</p>
                <a href="mailto:yingpin.lan@gmail.com" className="hover:text-blue-400 transition-colors">
                    yingpin.lan@gmail.com
                </a>
            </div>
        </footer>

      </main>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1a1a1a] border-t border-gray-800 p-4 pb-6 shadow-[0_-5px_20px_rgba(0,0,0,0.5)] z-40">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            
            {/* Mini Info Display */}
            <div className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">Current Chord</span>
                <span className={`text-lg font-bold truncate max-w-[120px] sm:max-w-xs ${hasInput ? 'text-blue-400' : 'text-gray-600'}`}>
                    {hasInput ? primaryChordName : '—'}
                </span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
                 <button 
                    onClick={handleReset} 
                    className="p-3 text-gray-400 hover:text-red-400 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                    title="Clear Board"
                 >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                 </button>

                 <div className="flex bg-blue-600 rounded-full p-1 shadow-lg shadow-blue-900/40">
                    <button 
                        onClick={handleStrumFast}
                        className="flex items-center gap-2 px-6 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-full font-bold text-sm transition-all active:scale-95"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        <span className="hidden sm:inline">Strum</span>
                    </button>
                    <div className="w-[1px] bg-blue-400 mx-1 self-stretch opacity-50"></div>
                    <button 
                        onClick={handleStrumSlow}
                        className="px-4 py-2 hover:bg-blue-500/50 text-white rounded-full transition-colors active:scale-95"
                        title="Arpeggiate"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M15 16.26l-6-4.5v9l6-4.5zM15 7.74l-6-4.5v9l6-4.5z"/></svg>
                    </button>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}

export default App;
