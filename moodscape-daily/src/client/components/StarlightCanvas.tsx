import React, { useMemo } from 'react';

interface Star {
  id: number;
  cx: number;
  cy: number;
  r: number;
  duration: string;
  delay: string;
  color: string;
}

export const StarlightCanvas: React.FC = () => {
  const stars = useMemo<Star[]>(() => {
    const palette = ['#F8FAFC', '#FDE68A', '#BAE6FD', '#DDD6FE', '#99F6E4'];
    return Array.from({ length: 42 }, (_, i) => {
      // Deterministic pseudo-random scatter so stars never jump on re-render
      const seed1 = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
      const seed2 = Math.sin(i * 78.233 + 1.618) * 28461.1923;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      return {
        id: i,
        cx: Number((rx * 100).toFixed(2)),
        cy: Number((ry * 100).toFixed(2)),
        r: i % 5 === 0 ? 1.5 : i % 2 === 0 ? 1.1 : 0.75,
        duration: `${(3.2 + (i % 6) * 0.75).toFixed(1)}s`,
        delay: `${((i % 9) * 0.45).toFixed(2)}s`,
        color: palette[i % palette.length],
      };
    });
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Deep twilight celestial radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 15%, rgba(30, 41, 78, 0.45) 0%, rgba(11, 15, 25, 0.92) 65%, #0B0F19 100%)',
        }}
      />
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full blur-3xl opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.28), rgba(139, 92, 246, 0.14), transparent 70%)',
        }}
      />
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        {stars.map((star) => (
          <circle
            key={star.id}
            cx={`${star.cx}%`}
            cy={`${star.cy}%`}
            r={star.r}
            fill={star.color}
            className="animate-twinkle"
            style={
              {
                '--twinkle-duration': star.duration,
                '--twinkle-delay': star.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </svg>
    </div>
  );
};
