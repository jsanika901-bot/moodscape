import React, { useEffect, useMemo, useState } from 'react';
import { Award, Sparkles, X } from 'lucide-react';
import { isRareAuraCombo, MOOD_MAP } from '../data/moods';
import { MoodId, ZoneSelection } from '../types/moodscape';

interface QuiltTile {
  id: number;
  handle: string;
  sky: MoodId;
  tower: MoodId;
  beam: MoodId;
  isYou?: boolean;
  isRare: boolean;
}

interface SubredditQuiltModalProps {
  isOpen: boolean;
  onClose: () => void;
  playerSelection: ZoneSelection;
}

const COMMUNITY_TILES_SEED: Omit<QuiltTile, 'id' | 'isRare'>[] = [
  { handle: 'u/nocturne_tide', sky: 'rainy', tower: 'foggy', beam: 'sunny' },
  { handle: 'u/prism_lark', sky: 'sunny', tower: 'rainy', beam: 'electric' },
  { handle: 'u/coastal_drift', sky: 'breezy', tower: 'breezy', beam: 'sunny' },
  { handle: 'u/velvet_gale', sky: 'stormy', tower: 'rainy', beam: 'electric' },
  { handle: 'u/amber_watch', sky: 'sunny', tower: 'sunny', beam: 'breezy' },
  { handle: 'u/mist_harbor', sky: 'foggy', tower: 'foggy', beam: 'rainy' },
  { handle: 'u/neon_keel', sky: 'electric', tower: 'breezy', beam: 'electric' },
  { handle: 'u/solstice_fin', sky: 'sunny', tower: 'breezy', beam: 'sunny' },
  { handle: 'u/indigo_vane', sky: 'rainy', tower: 'stormy', beam: 'foggy' },
  { handle: 'u/sea_glass_99', sky: 'breezy', tower: 'foggy', beam: 'breezy' },
  { handle: 'u/crimson_shoal', sky: 'stormy', tower: 'stormy', beam: 'sunny' },
  { handle: 'u/starlit_oar', sky: 'electric', tower: 'rainy', beam: 'sunny' },
  // index 12 will be replaced by the player's own tile ("You")
  { handle: 'You', sky: 'sunny', tower: 'rainy', beam: 'electric' },
  { handle: 'u/calm_horizon', sky: 'breezy', tower: 'sunny', beam: 'breezy' },
  { handle: 'u/rain_lantern', sky: 'rainy', tower: 'rainy', beam: 'sunny' },
  { handle: 'u/violet_haze', sky: 'foggy', tower: 'electric', beam: 'foggy' },
  { handle: 'u/dawn_breaker', sky: 'sunny', tower: 'foggy', beam: 'electric' },
  { handle: 'u/gale_keeper', sky: 'stormy', tower: 'foggy', beam: 'rainy' },
  { handle: 'u/mint_beacon', sky: 'breezy', tower: 'rainy', beam: 'breezy' },
  { handle: 'u/volt_pier', sky: 'electric', tower: 'sunny', beam: 'electric' },
  { handle: 'u/dusk_cairn', sky: 'foggy', tower: 'rainy', beam: 'sunny' },
  { handle: 'u/tidal_echo', sky: 'rainy', tower: 'breezy', beam: 'rainy' },
  { handle: 'u/aurora_spire', sky: 'electric', tower: 'foggy', beam: 'breezy' },
  { handle: 'u/ember_cove', sky: 'sunny', tower: 'stormy', beam: 'sunny' },
  { handle: 'u/quiet_buoy', sky: 'foggy', tower: 'breezy', beam: 'foggy' },
];

export const SubredditQuiltModal: React.FC<SubredditQuiltModalProps> = ({
  isOpen,
  onClose,
  playerSelection,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(12);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedIndex(12);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const tiles = useMemo<QuiltTile[]>(() => {
    const sky = playerSelection.sky ?? 'rainy';
    const tower = playerSelection.tower ?? 'foggy';
    const beam = playerSelection.beam ?? 'sunny';

    return COMMUNITY_TILES_SEED.map((seed, idx) => {
      if (idx === 12) {
        return {
          id: idx,
          handle: 'You (Today)',
          sky,
          tower,
          beam,
          isYou: true,
          isRare: isRareAuraCombo(sky, tower, beam),
        };
      }
      return {
        id: idx,
        ...seed,
        isRare: isRareAuraCombo(seed.sky, seed.tower, seed.beam),
      };
    });
  }, [playerSelection]);

  if (!isOpen) return null;

  const activeTile = tiles[selectedIndex] ?? tiles[12];
  const skyMood = MOOD_MAP[activeTile.sky];
  const towerMood = MOOD_MAP[activeTile.tower];
  const beamMood = MOOD_MAP[activeTile.beam];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quilt-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0F1626]/95 shadow-[0_24px_70px_rgba(0,0,0,0.75)] p-4 sm:p-5 flex flex-col gap-3 max-h-[92dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="quilt-modal-title" className="font-display text-lg font-semibold text-white leading-tight">
              Subreddit Quilt · Day #1
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              25 recent stained-glass tiles from the r/Moodscape community
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Subreddit Quilt"
            className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1.5 flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 5x5 Stained-Glass Mosaic Wall */}
        <div className="grid grid-cols-5 gap-1.5 p-2 rounded-xl bg-slate-950/75 border border-white/10">
          {tiles.map((tile, idx) => {
            const isSelected = idx === selectedIndex;
            const s = MOOD_MAP[tile.sky];
            const t = MOOD_MAP[tile.tower];
            const b = MOOD_MAP[tile.beam];

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`${tile.handle}: ${s.name}, ${t.name}, ${b.name}`}
                className={`relative aspect-square rounded-lg overflow-hidden transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                  isSelected
                    ? 'scale-[1.06] ring-2 ring-white z-10 shadow-[0_0_16px_rgba(255,255,255,0.35)]'
                    : 'hover:scale-[1.04] opacity-90 hover:opacity-100'
                } ${tile.isYou ? 'ring-2 ring-amber-300' : ''}`}
              >
                <svg viewBox="0 0 60 60" className="w-full h-full block">
                  {/* Sky background shards */}
                  <polygon points="0,0 60,0 60,42 0,42" fill={s.secondaryHex} stroke="#090D16" strokeWidth="1.5" />
                  <polygon points="0,42 60,42 60,60 0,60" fill={s.accentHex} stroke="#090D16" strokeWidth="1.5" />
                  {/* Prismatic Beam shards */}
                  <polygon points="30,18 60,8 60,28" fill={b.primaryHex} fillOpacity="0.92" stroke="#090D16" strokeWidth="1.3" />
                  <polygon points="30,18 0,10 0,26" fill={b.secondaryHex} fillOpacity="0.82" stroke="#090D16" strokeWidth="1.3" />
                  {/* Mini Lighthouse Tower */}
                  <polygon points="24,54 27,20 33,20 36,54" fill={t.primaryHex} stroke="#090D16" strokeWidth="1.5" />
                  <polygon points="30,13 25,20 35,20" fill={t.accentHex} stroke="#090D16" strokeWidth="1.4" />
                  <circle cx="30" cy="20" r="3.2" fill={b.primaryHex} stroke="#090D16" strokeWidth="1.1" />
                </svg>

                {tile.isRare && (
                  <span
                    className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-amber-300/90 text-slate-950 flex items-center justify-center shadow"
                    title="Rare Aura"
                  >
                    <Sparkles className="w-2 h-2" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Tile Inspector */}
        <div className="rounded-xl px-3.5 py-2.5 border border-white/12 bg-white/[0.05] flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-white truncate">{activeTile.handle}</span>
              {activeTile.isRare && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-300/15 border border-amber-300/40 text-amber-200 text-[10px] font-semibold whitespace-nowrap shrink-0">
                  <Award className="w-2.5 h-2.5" />
                  Aura Twin
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5 truncate">
              {skyMood.emoji} {skyMood.name} · {towerMood.emoji} {towerMood.name} · {beamMood.emoji} {beamMood.name}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
