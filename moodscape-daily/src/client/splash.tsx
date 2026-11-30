import './index.css';
import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import * as DevvitClient from '@devvit/web/client';

function Splash() {
  const handlePlay = (e: React.MouseEvent) => {
    try {
      const fn = (DevvitClient as any).requestExpandedMode;
      if (typeof fn === 'function') {
        fn(e.nativeEvent, 'game');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      style={{
        height: '100dvh',
        width: '100%',
        background: 'radial-gradient(circle at 50% 25%, #1e1b4b 0%, #0b0f19 75%)',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          padding: '4px 12px',
          borderRadius: '999px',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          background: 'rgba(251,191,36,0.14)',
          color: '#fcd34d',
          border: '1px solid rgba(251,191,36,0.35)',
          marginBottom: '12px',
        }}
      >
        Daily Stained-Glass Puzzle
      </div>
      <h1 style={{ fontSize: '34px', fontWeight: 800, margin: '0 0 8px 0', color: '#ffffff' }}>
        MOODSCAPE
      </h1>
      <p style={{ fontSize: '14px', color: '#cbd5e1', maxWidth: '300px', margin: '0 0 22px 0', lineHeight: 1.5 }}>
        Shape your daily vibe, unlock the secret Rare Aura, and light up today&apos;s community quilt.
      </p>
      <button
        onClick={handlePlay}
        style={{
          padding: '14px 28px',
          borderRadius: '999px',
          border: 'none',
          fontWeight: 700,
          fontSize: '15px',
          color: '#0f172a',
          background: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)',
          boxShadow: '0 0 24px rgba(245,158,11,0.45)',
          cursor: 'pointer',
        }}
      >
        ✨ Shape Today&apos;s Vibe
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
