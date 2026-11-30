import "./index.css";
import { useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { PuzzleScreen } from './components/PuzzleScreen';
import { ResultScreen } from './components/ResultScreen';
import { StarlightCanvas } from './components/StarlightCanvas';
import { StartScreen } from './components/StartScreen';
import { isRareAuraCombo, MOOD_MAP, ZONES } from './data/moods';
import { GameStep, MoodId, ZoneHistoryEntry, ZoneId, ZoneSelection } from './types/moodscape';
import { playCompletionChord, playGlassTone } from './utils/sound';

const INITIAL_SELECTION: ZoneSelection = {
  sky: null,
  tower: null,
  beam: null,
};

export default function App() {
  const [step, setStep] = useState<GameStep>('START');
  const [selection, setSelection] = useState<ZoneSelection>(INITIAL_SELECTION);
  const [activeZone, setActiveZone] = useState<ZoneId>('sky');
  const [history, setHistory] = useState<ZoneHistoryEntry[]>([]);
  const [vibeCount, setVibeCount] = useState<number>(14280);
  const [muted, setMuted] = useState<boolean>(false);

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
  }, []);

  // Gentle live global pulse tick
  useEffect(() => {
    const interval = setInterval(() => {
      setVibeCount((prev) => prev + 1);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    playGlassTone(523.25, muted, 0.28, 0.06);
    setStep('PUZZLE');
  };

  const handleSelectZone = (zone: ZoneId) => {
    playGlassTone(440, muted, 0.14, 0.04);
    setActiveZone(zone);
  };

  const handlePickMood = (moodId: MoodId) => {
    const moodDef = MOOD_MAP[moodId];
    playGlassTone(moodDef.chimeFreq, muted, 0.25, 0.07);

    const nextSelection: ZoneSelection = {
      ...selection,
      [activeZone]: moodId,
    };

    setHistory((prev) => [
      ...prev,
      { zone: activeZone, previousMood: selection[activeZone] },
    ]);
    setSelection(nextSelection);

    // Auto-advance sequentially to the next unfilled zone
    const currentIndex = ZONES.findIndex((z) => z.id === activeZone);
    const orderedZones = [
      ...ZONES.slice(currentIndex + 1),
      ...ZONES.slice(0, currentIndex),
    ];
    const nextEmpty = orderedZones.find((z) => nextSelection[z.id] === null);
    if (nextEmpty) {
      setActiveZone(nextEmpty.id);
    }
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    playGlassTone(349.23, muted, 0.18, 0.05);

    setSelection((prev) => ({
      ...prev,
      [last.zone]: last.previousMood,
    }));
    setActiveZone(last.zone);
    setHistory((prev) => prev.slice(0, -1));
  };

  const handleComplete = () => {
    if (!selection.sky || !selection.tower || !selection.beam) return;
    const rare = isRareAuraCombo(selection.sky, selection.tower, selection.beam);
    playCompletionChord(rare, muted);
    setVibeCount((prev) => prev + 1);
    setStep('RESULT');
  };

  const handleRemix = () => {
    playGlassTone(493.88, muted, 0.22, 0.05);
    setSelection(INITIAL_SELECTION);
    setActiveZone('sky');
    setHistory([]);
    setStep('PUZZLE');
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#0B0F19] text-slate-100 flex flex-col">
      <StarlightCanvas />

      {/* Compact Single-Row Header (<= 48px) */}
      <header className="relative z-10 h-12 shrink-0 px-4 sm:px-8 max-w-6xl w-full mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setStep('START')}
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-white hover:text-amber-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded"
          >
            MOODSCAPE
          </button>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.07] border border-white/15 text-amber-200/95 whitespace-nowrap shrink-0">
            Streak: 1 Day 🔥
          </span>
        </div>

        {step !== 'START' && (
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300 truncate">
            <span>{formattedDate}</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="text-amber-300/90 truncate">Day #1: The Midnight Lighthouse</span>
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {step === 'PUZZLE' && (
            <span className="sm:hidden font-mono-tabular text-[11px] text-slate-300 whitespace-nowrap">
              {Object.values(selection).filter(Boolean).length}/3 Lit
            </span>
          )}
          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? 'Unmute chimes' : 'Mute chimes'}
            title={muted ? 'Unmute chimes' : 'Mute chimes'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Single-Viewport Stage */}
      <main className="relative z-10 flex-1 min-h-0 w-full overflow-hidden">
        {step === 'START' && (
          <StartScreen
            formattedDate={formattedDate}
            vibeCount={vibeCount}
            onStart={handleStart}
          />
        )}

        {step === 'PUZZLE' && (
          <PuzzleScreen
            selection={selection}
            activeZone={activeZone}
            canUndo={history.length > 0}
            onSelectZone={handleSelectZone}
            onPickMood={handlePickMood}
            onUndo={handleUndo}
            onComplete={handleComplete}
          />
        )}

        {step === 'RESULT' && (
          <ResultScreen
            selection={selection}
            formattedDate={formattedDate}
            onRemix={handleRemix}
          />
        )}
      </main>
    </div>
  );
}

import { StrictMode as _StrictMode } from 'react';
import { createRoot as _createRoot } from 'react-dom/client';
_createRoot(document.getElementById('root')!).render(
  <_StrictMode>
    <App />
  </_StrictMode>
);
