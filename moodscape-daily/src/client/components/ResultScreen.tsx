import React, { useState } from 'react';
import { Award, Check, LayoutGrid, RotateCcw, Share2, Sparkles, Stars } from 'lucide-react';
import {
  computeCommunityPulse,
  generatePoeticReflection,
  isRareAuraCombo,
  MOOD_MAP,
} from '../data/moods';
import { MoodId, ZoneSelection } from '../types/moodscape';
import { ConstellationView } from './ConstellationView';
import { LighthouseMosaic } from './LighthouseMosaic';
import { MoodIcon } from './MoodIcon';
import { SubredditQuiltModal } from './SubredditQuiltModal';

interface ResultScreenProps {
  selection: ZoneSelection;
  formattedDate: string;
  onRemix: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  selection,
  formattedDate,
  onRemix,
}) => {
  const [showConstellation, setShowConstellation] = useState(false);
  const [showQuiltModal, setShowQuiltModal] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const skyMood: MoodId = selection.sky ?? 'rainy';
  const towerMood: MoodId = selection.tower ?? 'foggy';
  const beamMood: MoodId = selection.beam ?? 'sunny';

  const rareAura = isRareAuraCombo(skyMood, towerMood, beamMood);
  const poem = generatePoeticReflection(skyMood, towerMood, beamMood);
  const pulse = computeCommunityPulse(skyMood, towerMood, beamMood);

  const skyDef = MOOD_MAP[skyMood];
  const towerDef = MOOD_MAP[towerMood];
  const beamDef = MOOD_MAP[beamMood];

  const handleShare = async () => {
    const emojiRow = `${skyDef.emoji} Sky: ${skyDef.name} | ${towerDef.emoji} Tower: ${towerDef.name} | ${beamDef.emoji} Beam: ${beamDef.name}`;
    const rareLine = rareAura ? '\n✨ RARE AURA UNLOCKED — Aura Twin' : '';
    const shareText = [
      `MOODSCAPE · Day #1: The Midnight Lighthouse (${formattedDate})`,
      `${poem.auraTitle}${rareLine}`,
      emojiRow,
      `"${poem.line1} ${poem.line2}"`,
    ].join('\n');

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    } catch {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-2 lg:gap-8 px-3.5 pt-1 pb-3 sm:px-6 max-w-6xl mx-auto">
      {/* Left/Top Column: Artwork or 7-Day Constellation + Aura Header */}
      <div className="lg:col-span-5 flex-1 min-h-0 flex flex-col items-center justify-center gap-2 w-full">
        {/* Result Aura Header */}
        <div className="w-full max-w-[440px] flex items-center justify-between gap-2 px-1 shrink-0">
          {rareAura ? (
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="font-display text-sm sm:text-base font-bold tracking-wide text-amber-200 truncate">
                RARE AURA UNLOCKED!
              </span>
            </div>
          ) : (
            <div className="min-w-0">
              <h2 className="font-display text-sm sm:text-lg font-semibold text-white truncate">
                {poem.auraTitle}
              </h2>
            </div>
          )}

          {rareAura ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-300/15 border border-amber-300/45 text-amber-200 text-[11px] font-semibold whitespace-nowrap shrink-0">
              <Award className="w-3.5 h-3.5" />
              Aura Twin
            </span>
          ) : (
            <span className="text-xs text-slate-300 whitespace-nowrap shrink-0">
              {skyDef.emoji} · {towerDef.emoji} · {beamDef.emoji}
            </span>
          )}
        </div>

        {/* Visual Showcase: Stained Glass Mosaic OR 7-Day Constellation */}
        <div className="flex-1 min-h-0 w-full flex items-center justify-center">
          <div className="w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[430px] max-h-full aspect-[6/5] flex items-center justify-center">
            {showConstellation ? (
              <ConstellationView
                todayMood={beamMood}
                isRareAura={rareAura}
                className="w-full h-full"
              />
            ) : (
              <LighthouseMosaic
                selection={selection}
                activeZone={null}
                isRareAura={rareAura}
                className="w-full h-full"
              />
            )}
          </div>
        </div>
      </div>

      {/* Right/Bottom Column: Poetic Reflection, Community Pulse & Actions */}
      <div className="lg:col-span-7 shrink-0 flex flex-col gap-2 sm:gap-3 w-full max-w-[460px] mx-auto lg:max-w-none">
        {/* 2-Line Poetic Reflection */}
        <div
          className={`rounded-xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 border backdrop-blur-md ${
            rareAura
              ? 'border-amber-300/40 bg-amber-500/[0.08]'
              : 'border-white/12 bg-white/[0.04]'
          }`}
        >
          <p className="font-display italic text-xs sm:text-base text-slate-100 leading-snug">
            {poem.line1}
            <br />
            {poem.line2}
          </p>
        </div>

        {/* Community Pulse Bars */}
        <div className="rounded-xl px-3.5 py-2.5 sm:px-5 sm:py-3.5 border border-white/12 bg-white/[0.04] backdrop-blur-md">
          <div className="flex items-center justify-between mb-1.5 sm:mb-2.5">
            <h3 className="text-xs sm:text-sm font-semibold text-white">
              Community Pulse Today
            </h3>
            <span className="font-mono-tabular text-[11px] text-slate-400">
              Global Share
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-x-3 gap-y-1.5 sm:gap-y-2">
            {pulse.map(({ mood, percent }) => (
              <div key={mood.id} className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between text-[11px] sm:text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium truncate">
                    <MoodIcon moodId={mood.id} className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                    <span className="truncate">{mood.name}</span>
                  </span>
                  <span className="font-mono-tabular text-slate-300 font-medium shrink-0">
                    {percent}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${mood.barClass} transition-all duration-500`}
                    style={{ width: `${Math.max(percent * 2.4, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowConstellation((prev) => !prev)}
              className={`flex-1 sm:flex-initial min-h-[42px] px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-150 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                showConstellation
                  ? 'border-sky-300/60 bg-sky-400/20 text-sky-100'
                  : 'border-white/15 bg-white/[0.06] text-slate-100 hover:bg-white/[0.11]'
              }`}
            >
              <Stars className="w-3.5 h-3.5 shrink-0" />
              <span>{showConstellation ? 'View Mosaic' : '7-Day Constellation'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowQuiltModal(true)}
              className="min-h-[42px] px-3 py-2 rounded-xl border border-white/15 bg-white/[0.06] text-slate-100 hover:bg-white/[0.11] text-xs font-medium transition-all duration-150 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Subreddit Quilt</span>
            </button>
          </div>

          <div className="flex items-center gap-2 flex-1">
            <button
              type="button"
              onClick={handleShare}
              className="flex-1 min-h-[44px] px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 shadow-[0_0_24px_rgba(251,191,36,0.38)] hover:shadow-[0_0_34px_rgba(251,191,36,0.58)] active:scale-[0.98] transition-all duration-150 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>Share Vibe Card</span>
            </button>

            <button
              type="button"
              onClick={onRemix}
              title="Remix today's mosaic"
              aria-label="Remix today's mosaic"
              className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl border border-white/15 bg-white/[0.05] text-slate-200 hover:bg-white/[0.1] transition-all duration-150 inline-flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <SubredditQuiltModal
        isOpen={showQuiltModal}
        onClose={() => setShowQuiltModal(false)}
        playerSelection={selection}
      />

      {/* Toast Notification */}
      {copiedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900/95 border border-amber-300/45 text-amber-100 text-xs sm:text-sm font-medium shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md inline-flex items-center gap-2 whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-amber-300 shrink-0" />
          <span>Copied to Share on Reddit!</span>
        </div>
      )}
    </div>
  );
};
