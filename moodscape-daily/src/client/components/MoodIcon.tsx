import React from 'react';
import { MoodId } from '../types/moodscape';

interface MoodIconProps {
  moodId: MoodId;
  className?: string;
}

export const MoodIcon: React.FC<MoodIconProps> = ({ moodId, className = 'w-5 h-5' }) => {
  switch (moodId) {
    case 'sunny':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" fill="currentColor" fillOpacity="0.95" />
          <path
            d="M12 2.5V5M12 19V21.5M4.5 12H2M22 12H19.5M5.6 5.6L7.4 7.4M16.6 16.6L18.4 18.4M18.4 5.6L16.6 7.4M7.4 16.6L5.6 18.4"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'breezy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3.5 9.5H15.5C17.16 9.5 18.5 8.16 18.5 6.5C18.5 4.84 17.16 3.5 15.5 3.5C14.1 3.5 12.95 4.45 12.6 5.75"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M3.5 14H18.5C20.16 14 21.5 15.34 21.5 17C21.5 18.66 20.16 20 18.5 20C17.1 20 15.95 19.05 15.6 17.75"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path d="M5 17.5H11.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeOpacity="0.75" />
        </svg>
      );
    case 'electric':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.2 2.5L5.5 13.2H11.8L10.8 21.5L18.5 10.8H12.2L13.2 2.5Z"
            fill="currentColor"
            fillOpacity="0.25"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'rainy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 14.5H17.2C19.3 14.5 21 12.8 21 10.7C21 8.7 19.45 7.05 17.5 6.9C16.75 4.65 14.6 3 12.05 3C8.9 3 6.35 5.55 6.35 8.7C6.35 8.95 6.37 9.2 6.4 9.45C4.5 9.75 3 11.4 3 13.4C3 14.02 3.15 14.5 3.5 14.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 17.5L7.3 20.5M12.5 17.5L11.3 20.5M16.5 17.5L15.3 20.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'stormy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 14H17.4C19.4 14 21 12.4 21 10.4C21 8.55 19.55 7.02 17.75 6.85C16.95 4.6 14.8 3 12.25 3C9.1 3 6.55 5.5 6.5 8.65C4.55 8.95 3.1 10.6 3.1 12.6C3.1 13.45 3.4 14 4 14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12.6 12.5L9.5 17H12.8L11.4 21.5L15.5 16H12.1L12.6 12.5Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'foggy':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 8.5H19.5M6.5 12.5H17.5M3.5 16.5H14.5M17.5 16.5H20.5M7.5 20H16.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
