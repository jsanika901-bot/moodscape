import React, { useState } from 'react';
import { buildConstellationDays, MOOD_MAP } from '../data/moods';
import { MoodId } from '../types/moodscape';

interface ConstellationViewProps {
  todayMood: MoodId;
  isRareAura: boolean;
  className?: string;
}

export const ConstellationView: React.FC<ConstellationViewProps> = ({
  todayMood,
  isRareAura,
  className = '',
}) => {
  const days = buildConstellationDays(todayMood, isRareAura);
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const activeNode = days.find((d) => d.day === selectedDay) ?? days[0];
  const todayMoodDef = MOOD_MAP[todayMood];

  return (
    <div
      className={`relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950/65 backdrop-blur-md flex flex-col justify-between p-3 ${className}`}
    >
      <div className="flex items-center justify-between gap-2 px-1">
        <div>
          <h3 className="font-display text-sm sm:text-base font-semibold text-slate-100 leading-tight">
            7-Day Emotional Constellation
          </h3>
          <p className="text-[11px] text-slate-400">
            Tap any star to inspect your weekly celestial arc
          </p>
        </div>
        <span className="font-mono-tabular text-[11px] text-amber-300/90 whitespace-nowrap shrink-0">
          1 / 7 Stars Lit
        </span>
      </div>

      <svg
        viewBox="0 0 400 220"
        className="w-full flex-1 min-h-0 my-1 select-none"
        role="img"
        aria-label="7-Day Mood Constellation map"
      >
        <defs>
          <radialGradient id="todayStarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isRareAura ? '#FDE047' : todayMoodDef.primaryHex} stopOpacity="0.95" />
            <stop offset="55%" stopColor={todayMoodDef.secondaryHex} stopOpacity="0.35" />
            <stop offset="100%" stopColor={todayMoodDef.accentHex} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle astronomical coordinate rings */}
        <circle cx="200" cy="118" r="72" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 5" />
        <circle cx="200" cy="118" r="126" fill="none" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 6" />

        {/* Constellation connecting vectors */}
        {days.slice(0, -1).map((node, idx) => {
          const next = days[idx + 1];
          const isLitEdge = node.moodId !== null && next.moodId !== null;
          return (
            <line
              key={`edge-${node.day}`}
              x1={node.x}
              y1={node.y}
              x2={next.x}
              y2={next.y}
              stroke={isLitEdge ? todayMoodDef.primaryHex : 'rgba(148, 163, 184, 0.25)'}
              strokeWidth={isLitEdge ? '2' : '1.25'}
              strokeDasharray={isLitEdge ? undefined : '4 4'}
            />
          );
        })}

        {/* Star Nodes */}
        {days.map((node) => {
          const isSelected = node.day === selectedDay;
          const mood = node.moodId ? MOOD_MAP[node.moodId] : null;
          const nodeColor = node.isRare ? '#FDE047' : mood ? mood.primaryHex : '#64748B';

          return (
            <g
              key={node.day}
              onClick={() => setSelectedDay(node.day)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`${node.label}: ${node.theme}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDay(node.day);
                }
              }}
            >
              {/* Invisible generous touch hitbox */}
              <circle cx={node.x} cy={node.y} r="22" fill="transparent" />

              {node.isToday && (
                <circle cx={node.x} cy={node.y} r="26" fill="url(#todayStarGlow)" />
              )}

              {isSelected && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="14"
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="1.4"
                  strokeOpacity="0.8"
                />
              )}

              {mood ? (
                <path
                  d={`M ${node.x} ${node.y - 9} L ${node.x + 2.8} ${node.y - 2.8} L ${node.x + 9} ${node.y} L ${node.x + 2.8} ${node.y + 2.8} L ${node.x} ${node.y + 9} L ${node.x - 2.8} ${node.y + 2.8} L ${node.x - 9} ${node.y} L ${node.x - 2.8} ${node.y - 2.8} Z`}
                  fill={nodeColor}
                  stroke="#0B0F19"
                  strokeWidth="1"
                />
              ) : (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="4.5"
                  fill="#0B0F19"
                  stroke="rgba(148, 163, 184, 0.55)"
                  strokeWidth="1.6"
                />
              )}

              <text
                x={node.x}
                y={node.y + 20}
                textAnchor="middle"
                className="fill-slate-300 text-[10px] font-medium"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                D{node.day}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active Star Details Footer */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
        <div className="min-w-0">
          <span className="font-semibold text-slate-100">{activeNode.label}: </span>
          <span className="text-slate-300 truncate">{activeNode.theme}</span>
        </div>
        <span className="font-mono-tabular text-[11px] text-slate-400 whitespace-nowrap shrink-0">
          {activeNode.moodId
            ? `${MOOD_MAP[activeNode.moodId].emoji} ${MOOD_MAP[activeNode.moodId].name}`
            : 'Unlocks soon'}
        </span>
      </div>
    </div>
  );
};
