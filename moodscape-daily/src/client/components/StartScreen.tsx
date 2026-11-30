import React from 'react';
import { Sparkles } from 'lucide-react';
import { LighthouseMosaic } from './LighthouseMosaic';

interface StartScreenProps {
  formattedDate: string;
  vibeCount: number;
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  formattedDate,
  vibeCount,
  onStart,
}) => {
  return (
    <div className="w-full h-full flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-3 lg:gap-10 px-4 pt-2 pb-4 sm:px-8 max-w-6xl mx-auto">
      {/* Editorial Hero Column */}
      <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300/90 tracking-wide">
          <span>{formattedDate}</span>
          <span aria-hidden="true" className="text-slate-500">·</span>
          <span className="text-amber-300/95 font-medium">Day #1: The Midnight Lighthouse</span>
        </div>

        <h1 className="mt-1.5 sm:mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white [text-wrap:balance]">
          MOODSCAPE
        </h1>
        <p className="mt-1 text-sm sm:text-base text-slate-300 max-w-md">
          The World&apos;s Emotional Pulse. Color three stained-glass facets of tonight&apos;s lighthouse in 30 seconds.
        </p>

        {/* Desktop CTA & Live Counter */}
        <div className="hidden lg:flex flex-col items-start gap-4 mt-8">
          <button
            type="button"
            onClick={onStart}
            className="group relative inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3.5 rounded-xl font-semibold text-base text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 shadow-[0_0_32px_rgba(251,191,36,0.4)] hover:shadow-[0_0_44px_rgba(251,191,36,0.6)] active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
          >
            <Sparkles className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" />
            <span>Shape Today&apos;s Vibe</span>
          </button>

          <p className="font-mono-tabular text-sm text-slate-300">
            <span className="text-amber-300 font-semibold">{vibeCount.toLocaleString()}</span> Vibes Shared Today
          </p>
        </div>
      </div>

      {/* Stained-Glass Artwork Preview */}
      <div className="lg:col-span-6 flex-1 min-h-0 w-full flex items-center justify-center">
        <div className="w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[480px] max-h-full aspect-[6/5] flex items-center justify-center">
          <LighthouseMosaic
            selection={{ sky: 'rainy', tower: 'foggy', beam: 'sunny' }}
            activeZone={null}
            previewMode
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Mobile Bottom Thumb Zone: Live Counter + Glowing CTA */}
      <div className="lg:hidden shrink-0 flex flex-col items-center gap-2.5 w-full max-w-sm mx-auto">
        <p className="font-mono-tabular text-xs sm:text-sm text-slate-300">
          <span className="text-amber-300 font-semibold">{vibeCount.toLocaleString()}</span> Vibes Shared Today
        </p>

        <button
          type="button"
          onClick={onStart}
          className="w-full min-h-[48px] px-6 py-3 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 shadow-[0_0_28px_rgba(251,191,36,0.38)] hover:shadow-[0_0_38px_rgba(251,191,36,0.58)] active:scale-[0.98] transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          <Sparkles className="w-4 h-4" />
          <span>Shape Today&apos;s Vibe</span>
        </button>
      </div>
    </div>
  );
};
