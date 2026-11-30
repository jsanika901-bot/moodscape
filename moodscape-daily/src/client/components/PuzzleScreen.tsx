import React from 'react';
import { RotateCcw, Check } from 'lucide-react';
import { MOODS, MOOD_MAP, ZONES } from '../data/moods';
import { MoodId, ZoneId, ZoneSelection } from '../types/moodscape';
import { LighthouseMosaic } from './LighthouseMosaic';
import { MoodIcon } from './MoodIcon';

interface PuzzleScreenProps {
  selection: ZoneSelection;
  activeZone: ZoneId;
  canUndo: boolean;
  onSelectZone: (zone: ZoneId) => void;
  onPickMood: (moodId: MoodId) => void;
  onUndo: () => void;
  onComplete: () => void;
}

export const PuzzleScreen: React.FC<PuzzleScreenProps> = ({
  selection,
  activeZone,
  canUndo,
  onSelectZone,
  onPickMood,
  onUndo,
  onComplete,
}) => {
  const filledCount = Object.values(selection).filter(Boolean).length;
  const isComplete = filledCount === 3;
  const activeZoneMeta = ZONES.find((z) => z.id === activeZone) ?? ZONES[0];
  const activeZoneMood = selection[activeZone];

  return (
    <div className="w-full h-full flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-2.5 lg:gap-8 px-3.5 pt-1 pb-3 sm:px-6 max-w-6xl mx-auto">
      {/* Left/Top Column: Zone Selector + Interactive Lighthouse Mosaic */}
      <div className="lg:col-span-6 flex-1 min-h-0 flex flex-col items-center justify-center gap-2 w-full">
        {/* 3-Zone Segmented Selector */}
        <div
          className="w-full max-w-[440px] grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.05] border border-white/10 backdrop-blur-md shrink-0"
          role="tablist"
          aria-label="Lighthouse mosaic zones"
        >
          {ZONES.map((zone) => {
            const isSelected = activeZone === zone.id;
            const moodId = selection[zone.id];
            const mood = moodId ? MOOD_MAP[moodId] : null;
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectZone(zone.id)}
                className={`min-h-[40px] px-2 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  isSelected
                    ? 'bg-white/15 text-white shadow-sm ring-1 ring-white/25'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/30"
                  style={{
                    background: mood ? mood.gradientCss : 'rgba(255,255,255,0.12)',
                  }}
                />
                <span className="truncate">
                  {zone.stepNumber}. {zone.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Zone Prompt */}
        <p className="text-[11px] sm:text-xs text-slate-300 text-center shrink-0 truncate max-w-full px-2">
          <span className="text-amber-300 font-medium">{activeZoneMeta.label}:</span>{' '}
          <span>{activeZoneMeta.hint}</span>
        </p>

        {/* Centerpiece Stained-Glass SVG */}
        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <div className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[450px] max-h-full aspect-[6/5] flex items-center justify-center">
            <LighthouseMosaic
              selection={selection}
              activeZone={activeZone}
              onSelectZone={onSelectZone}
              interactive
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Right/Bottom Column: 6 Mood Energy Palettes + Undo / Complete Controls */}
      <div className="lg:col-span-6 shrink-0 flex flex-col gap-2.5 w-full max-w-[460px] mx-auto lg:max-w-none">
        <div className="hidden lg:flex items-baseline justify-between border-b border-white/10 pb-2">
          <h2 className="font-display text-xl font-semibold text-white">
            Mood Energy Palettes
          </h2>
          <span className="font-mono-tabular text-xs text-slate-300">
            {filledCount}/3 Facets Colored
          </span>
        </div>

        {/* 6 Mood Palettes Grid */}
        <div className="grid grid-cols-3 lg:grid-cols-2 gap-1.5 sm:gap-2.5">
          {MOODS.map((mood) => {
            const isZoneMatched = activeZoneMood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => onPickMood(mood.id)}
                className={`group relative min-h-[52px] sm:min-h-[60px] lg:min-h-[68px] px-2.5 py-2 rounded-xl border text-left transition-all duration-150 flex items-center gap-2 sm:gap-3 overflow-hidden cursor-pointer active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  isZoneMatched
                    ? 'border-white/70 bg-white/[0.12]'
                    : 'border-white/12 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25'
                }`}
                style={{
                  boxShadow: isZoneMatched ? `0 0 20px ${mood.glowRgba}` : undefined,
                }}
              >
                {/* Stained-glass swatch */}
                <span
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg shrink-0 flex items-center justify-center text-slate-950 shadow-inner border border-white/25 transition-transform duration-150 group-hover:scale-105"
                  style={{ background: mood.gradientCss }}
                >
                  <MoodIcon moodId={mood.id} className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs sm:text-sm font-semibold text-white leading-tight truncate">
                    {mood.name}
                  </span>
                  <span className="block text-[10px] sm:text-xs text-slate-300/90 leading-tight truncate">
                    {mood.feeling}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Undo & Complete Mosaic Action Bar */}
        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            className="min-h-[46px] px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/[0.1] disabled:opacity-35 disabled:pointer-events-none transition-all duration-150 inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Undo</span>
          </button>

          <button
            type="button"
            onClick={onComplete}
            disabled={!isComplete}
            className={`flex-1 min-h-[46px] px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
              isComplete
                ? 'cursor-pointer text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 shadow-[0_0_26px_rgba(251,191,36,0.42)] hover:shadow-[0_0_36px_rgba(251,191,36,0.62)] active:scale-[0.98]'
                : 'cursor-not-allowed bg-white/[0.06] text-slate-400 border border-white/10'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{isComplete ? 'Complete Mosaic' : `Fill ${3 - filledCount} More`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
