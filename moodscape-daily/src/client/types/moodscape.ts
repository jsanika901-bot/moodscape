export type MoodId = 'sunny' | 'breezy' | 'electric' | 'rainy' | 'stormy' | 'foggy';

export type ZoneId = 'sky' | 'tower' | 'beam';

export type GameStep = 'START' | 'PUZZLE' | 'RESULT';

export interface MoodDefinition {
  id: MoodId;
  name: string;
  feeling: string;
  emoji: string;
  paletteLabel: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
  glowRgba: string;
  gradientCss: string;
  barClass: string;
  baseCommunityShare: number;
  chimeFreq: number;
}

export type ZoneSelection = Record<ZoneId, MoodId | null>;

export interface ZoneHistoryEntry {
  zone: ZoneId;
  previousMood: MoodId | null;
}

export interface ConstellationDay {
  day: number;
  label: string;
  theme: string;
  moodId: MoodId | null;
  x: number;
  y: number;
  isToday?: boolean;
  isRare?: boolean;
}
