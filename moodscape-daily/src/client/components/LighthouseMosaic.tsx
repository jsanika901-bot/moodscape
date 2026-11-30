import React from 'react';
import { MOOD_MAP } from '../data/moods';
import { MoodId, ZoneId, ZoneSelection } from '../types/moodscape';

interface LighthouseMosaicProps {
  selection: ZoneSelection;
  activeZone: ZoneId | null;
  onSelectZone?: (zone: ZoneId) => void;
  interactive?: boolean;
  isRareAura?: boolean;
  previewMode?: boolean;
  className?: string;
}

const UNFILLED_COLORS = {
  primary: '#1E2942',
  secondary: '#141B2E',
  accent: '#0E1424',
};

function getZoneFillColors(moodId: MoodId | null) {
  if (!moodId) return UNFILLED_COLORS;
  const mood = MOOD_MAP[moodId];
  return {
    primary: mood.primaryHex,
    secondary: mood.secondaryHex,
    accent: mood.accentHex,
  };
}

export const LighthouseMosaic: React.FC<LighthouseMosaicProps> = ({
  selection,
  activeZone,
  onSelectZone,
  interactive = false,
  isRareAura = false,
  previewMode = false,
  className = '',
}) => {
  const skyColors = getZoneFillColors(selection.sky);
  const towerColors = getZoneFillColors(selection.tower);
  const beamColors = getZoneFillColors(selection.beam);

  const handleZoneClick = (zone: ZoneId) => {
    if (interactive && onSelectZone) {
      onSelectZone(zone);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, zone: ZoneId) => {
    if (!interactive || !onSelectZone) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectZone(zone);
    }
  };

  const skyOpacity = selection.sky ? 0.94 : previewMode ? 0.55 : 0.72;
  const towerOpacity = selection.tower ? 0.96 : previewMode ? 0.65 : 0.78;
  const beamOpacity = selection.beam ? 0.94 : previewMode ? 0.48 : 0.62;

  return (
    <div
      className={`relative rounded-2xl overflow-hidden border transition-all duration-300 ${
        isRareAura
          ? 'border-amber-300/70 animate-aura-pulse bg-slate-950/75'
          : 'border-white/15 bg-slate-950/55 shadow-[0_18px_50px_rgba(0,0,0,0.55)]'
      } ${className}`}
    >
      {/* Holographic golden shimmer overlay when Rare Aura is unlocked */}
      {isRareAura && (
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
          <div
            className="absolute -inset-y-10 w-1/2 animate-shimmer-sweep opacity-35"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(253, 224, 71, 0.55) 45%, rgba(56, 189, 248, 0.45) 60%, transparent 100%)',
            }}
          />
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              boxShadow: 'inset 0 0 28px rgba(253, 224, 71, 0.22)',
            }}
          />
        </div>
      )}

      <svg
        viewBox="0 0 360 300"
        className="w-full h-full block select-none"
        role={interactive ? 'group' : 'img'}
        aria-label="The Midnight Lighthouse stained-glass mosaic"
      >
        <defs>
          {/* Zone 1: Sky & Horizon Gradients */}
          <linearGradient id="skyGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={skyColors.accent} />
            <stop offset="55%" stopColor={skyColors.secondary} />
            <stop offset="100%" stopColor={skyColors.primary} />
          </linearGradient>
          <linearGradient id="skyGradWater" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={skyColors.secondary} />
            <stop offset="50%" stopColor={skyColors.accent} />
            <stop offset="100%" stopColor={skyColors.primary} />
          </linearGradient>

          {/* Zone 2: Lighthouse Tower Gradients */}
          <linearGradient id="towerGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={towerColors.primary} />
            <stop offset="52%" stopColor={towerColors.secondary} />
            <stop offset="100%" stopColor={towerColors.accent} />
          </linearGradient>
          <linearGradient id="towerGradDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={towerColors.secondary} />
            <stop offset="100%" stopColor={towerColors.accent} />
          </linearGradient>

          {/* Zone 3: Beam of Light Gradients */}
          <linearGradient id="beamGradRight" x1="0%" y1="50%" x2="100%" y2="40%">
            <stop offset="0%" stopColor={beamColors.primary} stopOpacity="0.98" />
            <stop offset="52%" stopColor={beamColors.secondary} stopOpacity="0.82" />
            <stop offset="100%" stopColor={beamColors.accent} stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="beamGradLeft" x1="100%" y1="50%" x2="0%" y2="40%">
            <stop offset="0%" stopColor={beamColors.primary} stopOpacity="0.96" />
            <stop offset="55%" stopColor={beamColors.secondary} stopOpacity="0.74" />
            <stop offset="100%" stopColor={beamColors.accent} stopOpacity="0.28" />
          </linearGradient>

          {/* Subtle Stained-Glass Specular Overlay */}
          <linearGradient id="glassFacetSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.26" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
          </linearGradient>

          <filter id="lanternGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id="mosaicFrameClip">
            <rect x="4" y="4" width="352" height="292" rx="14" />
          </clipPath>
        </defs>

        <g clipPath="url(#mosaicFrameClip)">
          {/* ========================================================== */}
          {/* ZONE 1: SKY & HORIZON (Stained-Glass Celestial Panes)      */}
          {/* ========================================================== */}
          <g
            onClick={() => handleZoneClick('sky')}
            onKeyDown={(e) => handleKeyDown(e, 'sky')}
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? 'button' : undefined}
            aria-label={`Zone 1: Sky and Horizon${selection.sky ? `, set to ${MOOD_MAP[selection.sky].name}` : ', unselected'}`}
            className={interactive ? 'cursor-pointer focus:outline-none' : undefined}
            style={{ opacity: skyOpacity, transition: 'opacity 200ms ease' }}
          >
            {/* Upper Twilight Sky Facets */}
            <polygon points="0,0 92,0 64,68 0,54" fill="url(#skyGradMain)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="92,0 180,0 144,58 64,68" fill="url(#skyGradMain)" fillOpacity="0.88" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="180,0 268,0 218,58 144,58" fill="url(#skyGradMain)" fillOpacity="0.96" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="268,0 360,0 360,54 294,70 218,58" fill="url(#skyGradMain)" fillOpacity="0.84" stroke="#090D16" strokeWidth="2.4" />

            {/* Mid Sky Radial Shards */}
            <polygon points="0,54 64,68 48,142 0,136" fill="url(#skyGradMain)" fillOpacity="0.8" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="64,68 144,58 128,128 48,142" fill="url(#skyGradMain)" fillOpacity="0.92" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="144,58 218,58 180,92" fill="url(#skyGradMain)" fillOpacity="0.78" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="218,58 294,70 314,136 232,126" fill="url(#skyGradMain)" fillOpacity="0.9" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="294,70 360,54 360,136 314,136" fill="url(#skyGradMain)" fillOpacity="0.76" stroke="#090D16" strokeWidth="2.4" />

            {/* Lower Sky Near Horizon */}
            <polygon points="0,136 48,142 96,204 0,204" fill="url(#skyGradMain)" fillOpacity="0.74" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="48,142 128,128 140,204 96,204" fill="url(#skyGradMain)" fillOpacity="0.86" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="232,126 314,136 264,204 220,204" fill="url(#skyGradMain)" fillOpacity="0.85" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="314,136 360,136 360,204 264,204" fill="url(#skyGradMain)" fillOpacity="0.72" stroke="#090D16" strokeWidth="2.4" />

            {/* Stained-Glass Crescent Moon Pane */}
            <path
              d="M72 34 A17 17 0 1 0 92 56 A13 13 0 1 1 72 34 Z"
              fill={selection.sky ? '#FEF9C3' : '#475569'}
              fillOpacity={selection.sky ? '0.9' : '0.45'}
              stroke="#090D16"
              strokeWidth="2"
            />

            {/* Horizon Ocean Shards */}
            <polygon points="0,204 96,204 72,248 0,242" fill="url(#skyGradWater)" fillOpacity="0.92" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="96,204 148,204 134,248 72,248" fill="url(#skyGradWater)" fillOpacity="0.78" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="212,204 264,204 286,248 226,248" fill="url(#skyGradWater)" fillOpacity="0.82" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="264,204 360,204 360,242 286,248" fill="url(#skyGradWater)" fillOpacity="0.94" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="0,242 72,248 54,300 0,300" fill="url(#skyGradWater)" fillOpacity="0.72" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="286,248 360,242 360,300 306,300" fill="url(#skyGradWater)" fillOpacity="0.74" stroke="#090D16" strokeWidth="2.4" />

            {/* Glass Sheen overlay on Sky */}
            <rect x="0" y="0" width="360" height="300" fill="url(#glassFacetSheen)" pointerEvents="none" />

            {/* Active Selection Border Highlight for Sky */}
            {activeZone === 'sky' && (
              <rect
                x="6"
                y="6"
                width="348"
                height="288"
                rx="12"
                fill="none"
                stroke="#F8FAFC"
                strokeWidth="2.5"
                strokeDasharray="7 5"
                strokeOpacity="0.9"
              />
            )}
          </g>

          {/* ========================================================== */}
          {/* ZONE 3: BEAM OF LIGHT (Prismatic Stained-Glass Rays)       */}
          {/* ========================================================== */}
          <g
            onClick={() => handleZoneClick('beam')}
            onKeyDown={(e) => handleKeyDown(e, 'beam')}
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? 'button' : undefined}
            aria-label={`Zone 3: Beam of Light${selection.beam ? `, set to ${MOOD_MAP[selection.beam].name}` : ', unselected'}`}
            className={`${interactive ? 'cursor-pointer focus:outline-none' : ''} ${selection.beam ? 'animate-beam-breathe' : ''}`}
            style={{ opacity: beamOpacity, transition: 'opacity 200ms ease' }}
          >
            {/* Left Sweeping Beam Facets */}
            <polygon points="164,84 0,38 0,72 164,96" fill="url(#beamGradLeft)" stroke="#090D16" strokeWidth="2.2" />
            <polygon points="164,96 0,72 0,118 164,104" fill="url(#beamGradLeft)" fillOpacity="0.88" stroke="#090D16" strokeWidth="2.2" />
            <polygon points="164,104 0,118 0,152 164,110" fill="url(#beamGradLeft)" fillOpacity="0.72" stroke="#090D16" strokeWidth="2.2" />

            {/* Right Sweeping Beam Facets */}
            <polygon points="196,84 360,34 360,74 196,96" fill="url(#beamGradRight)" stroke="#090D16" strokeWidth="2.2" />
            <polygon points="196,96 360,74 360,122 196,104" fill="url(#beamGradRight)" fillOpacity="0.92" stroke="#090D16" strokeWidth="2.2" />
            <polygon points="196,104 360,122 360,158 196,110" fill="url(#beamGradRight)" fillOpacity="0.74" stroke="#090D16" strokeWidth="2.2" />

            {/* Lantern Core Crystal */}
            <polygon
              points="164,80 180,74 196,80 196,112 180,116 164,112"
              fill={selection.beam ? beamColors.primary : '#334155'}
              stroke="#090D16"
              strokeWidth="2.4"
              filter={selection.beam ? 'url(#lanternGlow)' : undefined}
            />
            <polygon
              points="180,74 196,80 180,96 164,80"
              fill="#FFFFFF"
              fillOpacity={selection.beam ? '0.45' : '0.15'}
              stroke="#090D16"
              strokeWidth="1.6"
            />
            <polygon
              points="180,96 196,112 180,116 164,112"
              fill="#FFFFFF"
              fillOpacity={selection.beam ? '0.25' : '0.08'}
              stroke="#090D16"
              strokeWidth="1.6"
            />

            {/* Active Selection Border Highlight for Beam */}
            {activeZone === 'beam' && (
              <g pointerEvents="none">
                <polygon
                  points="164,80 0,34 0,156 164,114 196,114 360,160 360,30 196,80"
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="2.4"
                  strokeDasharray="6 4"
                />
              </g>
            )}
          </g>

          {/* ========================================================== */}
          {/* ZONE 2: LIGHTHOUSE TOWER & HEADLAND                        */}
          {/* ========================================================== */}
          <g
            onClick={() => handleZoneClick('tower')}
            onKeyDown={(e) => handleKeyDown(e, 'tower')}
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? 'button' : undefined}
            aria-label={`Zone 2: Lighthouse Tower${selection.tower ? `, set to ${MOOD_MAP[selection.tower].name}` : ', unselected'}`}
            className={interactive ? 'cursor-pointer focus:outline-none' : undefined}
            style={{ opacity: towerOpacity, transition: 'opacity 200ms ease' }}
          >
            {/* Cupola Spire & Roof */}
            <polygon points="180,38 180,58 164,66" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="180,38 196,66 180,58" fill="url(#towerGradMain)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="160,68 180,58 200,68 196,76 164,76" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />

            {/* Observation Gallery Deck */}
            <polygon points="154,114 206,114 202,126 158,126" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />

            {/* Tapered Tower Stained-Glass Masonry Bands */}
            <polygon points="158,126 180,126 178,162 152,154" fill="url(#towerGradMain)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="180,126 202,126 208,154 178,162" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />

            <polygon points="152,154 178,162 184,196 146,192" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="178,162 208,154 214,192 184,196" fill="url(#towerGradMain)" stroke="#090D16" strokeWidth="2.4" />

            <polygon points="146,192 184,196 176,232 140,228" fill="url(#towerGradMain)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="184,196 214,192 220,228 176,232" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />

            <polygon points="140,228 176,232 180,256 134,256" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="176,232 220,228 226,256 180,256" fill="url(#towerGradMain)" stroke="#090D16" strokeWidth="2.4" />

            {/* Keeper's Arched Window */}
            <path
              d="M174 170 C174 164 186 164 186 170 L186 184 L174 184 Z"
              fill={selection.beam ? beamColors.primary : '#1E293B'}
              stroke="#090D16"
              strokeWidth="2"
            />
            {/* Arched Doorway */}
            <path
              d="M172 238 C172 231 188 231 188 238 L188 256 L172 256 Z"
              fill="url(#towerGradMain)"
              fillOpacity="0.65"
              stroke="#090D16"
              strokeWidth="2.2"
            />

            {/* Rocky Coastal Headland Base Facets */}
            <polygon points="54,300 72,248 134,256 112,300" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="134,256 180,256 164,300 112,300" fill="url(#towerGradMain)" fillOpacity="0.88" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="180,256 226,256 248,300 164,300" fill="url(#towerGradDark)" stroke="#090D16" strokeWidth="2.4" />
            <polygon points="226,256 286,248 306,300 248,300" fill="url(#towerGradMain)" fillOpacity="0.82" stroke="#090D16" strokeWidth="2.4" />

            {/* Glass Sheen overlay on Tower */}
            <polygon
              points="180,38 206,120 226,256 134,256 154,120"
              fill="url(#glassFacetSheen)"
              pointerEvents="none"
            />

            {/* Active Selection Border Highlight for Tower */}
            {activeZone === 'tower' && (
              <polygon
                points="180,34 203,67 209,115 230,253 289,246 310,298 50,298 70,246 130,253 151,115 157,67"
                fill="none"
                stroke="#F8FAFC"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
            )}
          </g>
        </g>

        {/* Outer Lead-Came Frame */}
        <rect
          x="4"
          y="4"
          width="352"
          height="292"
          rx="14"
          fill="none"
          stroke={isRareAura ? '#FDE047' : 'rgba(255,255,255,0.16)'}
          strokeWidth={isRareAura ? '2.5' : '1.5'}
        />
      </svg>
    </div>
  );
};
