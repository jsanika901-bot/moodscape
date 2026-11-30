import { ConstellationDay, MoodDefinition, MoodId, ZoneId } from '../types/moodscape';

export const MOODS: MoodDefinition[] = [
  {
    id: 'sunny',
    name: 'Sunny',
    feeling: 'Joyful',
    emoji: '☀️',
    paletteLabel: 'Warm Gold & Amber',
    primaryHex: '#FDE047',
    secondaryHex: '#F59E0B',
    accentHex: '#EA580C',
    glowRgba: 'rgba(245, 158, 11, 0.45)',
    gradientCss: 'linear-gradient(135deg, #FDE047 0%, #F59E0B 55%, #EA580C 100%)',
    barClass: 'from-amber-300 via-amber-400 to-orange-500',
    baseCommunityShare: 24,
    chimeFreq: 523.25, // C5
  },
  {
    id: 'breezy',
    name: 'Breezy',
    feeling: 'Calm',
    emoji: '🍃',
    paletteLabel: 'Mint & Teal',
    primaryHex: '#6EE7B7',
    secondaryHex: '#14B8A6',
    accentHex: '#0F766E',
    glowRgba: 'rgba(20, 184, 166, 0.42)',
    gradientCss: 'linear-gradient(135deg, #6EE7B7 0%, #14B8A6 55%, #0F766E 100%)',
    barClass: 'from-emerald-300 via-teal-400 to-teal-600',
    baseCommunityShare: 21,
    chimeFreq: 587.33, // D5
  },
  {
    id: 'electric',
    name: 'Electric',
    feeling: 'Hyped',
    emoji: '⚡',
    paletteLabel: 'Neon Cyan & Violet',
    primaryHex: '#22D3EE',
    secondaryHex: '#6366F1',
    accentHex: '#A855F7',
    glowRgba: 'rgba(56, 189, 248, 0.46)',
    gradientCss: 'linear-gradient(135deg, #22D3EE 0%, #6366F1 52%, #A855F7 100%)',
    barClass: 'from-cyan-300 via-indigo-400 to-purple-500',
    baseCommunityShare: 18,
    chimeFreq: 659.25, // E5
  },
  {
    id: 'rainy',
    name: 'Rainy',
    feeling: 'Melancholic',
    emoji: '🌧️',
    paletteLabel: 'Deep Ocean Blue',
    primaryHex: '#60A5FA',
    secondaryHex: '#2563EB',
    accentHex: '#1E3A8A',
    glowRgba: 'rgba(59, 130, 246, 0.42)',
    gradientCss: 'linear-gradient(135deg, #60A5FA 0%, #2563EB 58%, #1E3A8A 100%)',
    barClass: 'from-sky-400 via-blue-500 to-blue-800',
    baseCommunityShare: 16,
    chimeFreq: 440.0, // A4
  },
  {
    id: 'stormy',
    name: 'Stormy',
    feeling: 'Stressed',
    emoji: '🌩️',
    paletteLabel: 'Crimson & Indigo',
    primaryHex: '#FB7185',
    secondaryHex: '#E11D48',
    accentHex: '#312E81',
    glowRgba: 'rgba(225, 29, 72, 0.42)',
    gradientCss: 'linear-gradient(135deg, #FB7185 0%, #E11D48 52%, #312E81 100%)',
    barClass: 'from-rose-400 via-rose-600 to-indigo-900',
    baseCommunityShare: 11,
    chimeFreq: 392.0, // G4
  },
  {
    id: 'foggy',
    name: 'Foggy',
    feeling: 'Tired',
    emoji: '🌫️',
    paletteLabel: 'Lavender & Mist',
    primaryHex: '#E9D5FF',
    secondaryHex: '#A78BFA',
    accentHex: '#64748B',
    glowRgba: 'rgba(167, 139, 250, 0.38)',
    gradientCss: 'linear-gradient(135deg, #E9D5FF 0%, #A78BFA 55%, #64748B 100%)',
    barClass: 'from-purple-200 via-violet-400 to-slate-500',
    baseCommunityShare: 10,
    chimeFreq: 493.88, // B4
  },
];

export const MOOD_MAP: Record<MoodId, MoodDefinition> = MOODS.reduce(
  (acc, mood) => {
    acc[mood.id] = mood;
    return acc;
  },
  {} as Record<MoodId, MoodDefinition>
);

export const ZONES: { id: ZoneId; stepNumber: number; label: string; shortLabel: string; hint: string }[] = [
  {
    id: 'sky',
    stepNumber: 1,
    label: 'Sky & Horizon',
    shortLabel: 'Sky',
    hint: 'Choose the atmosphere surrounding your night',
  },
  {
    id: 'tower',
    stepNumber: 2,
    label: 'Lighthouse Tower',
    shortLabel: 'Tower',
    hint: 'Color the stone heart standing against the tide',
  },
  {
    id: 'beam',
    stepNumber: 3,
    label: 'Beam of Light',
    shortLabel: 'Beam',
    hint: 'Cast the signal you are sending into the dark',
  },
];

export function isRareAuraCombo(sky: MoodId | null, tower: MoodId | null, beam: MoodId | null): boolean {
  if (!sky || !tower || !beam) return false;
  const set = new Set([sky, tower, beam]);
  return set.size === 3 && set.has('sunny') && set.has('rainy') && set.has('electric');
}

const SKY_IMAGERY: Record<MoodId, string> = {
  sunny: 'Beneath a horizon gilded in unexpected warmth,',
  breezy: 'Under drifting coastal winds that clear the midnight air,',
  electric: 'Across a charged sky humming with static and starlight,',
  rainy: 'Through quiet silver rain falling over open water,',
  stormy: 'Beneath restless clouds heavy with unspoken thunder,',
  foggy: 'Wrapped in soft lavender mist where the tide slows down,',
};

const TOWER_BEAM_CLOSING: Record<MoodId, Record<MoodId, string>> = {
  sunny: {
    sunny: 'your golden beacon turns simple joy into a lighthouse for everyone.',
    breezy: 'your sunlit tower breathes out calm across the waking sea.',
    electric: 'your warm heart sparks a fearless beam into tomorrow.',
    rainy: 'a steady lantern holds warmth even when your light leans blue.',
    stormy: 'bright stone stands firm while fierce currents break against the glass.',
    foggy: 'amber walls shelter a gentle glow made for quiet rest.',
  },
  breezy: {
    sunny: 'a tranquil tower sends golden clarity across the waves.',
    breezy: 'calm meets calm, tracing an unhurried path over still water.',
    electric: 'quiet balance ignites into a crisp, luminous pulse.',
    rainy: 'sea-glass serenity softens every distant ache in the beam.',
    stormy: 'cool coastal poise steadies a fierce and restless signal.',
    foggy: 'mint-green stillness lets a tired lantern exhale into the night.',
  },
  electric: {
    sunny: 'a vibrant tower pours liquid sunlight through every prism.',
    breezy: 'kinetic energy settles into a smooth, rhythmic tide of light.',
    electric: 'high-voltage wonder splits the midnight dark in neon.',
    rainy: 'vivid sparks soften into thoughtful indigo reflections.',
    stormy: 'restless lightning gathers into an unmistakable blaze.',
    foggy: 'bright voltage quiets to a gentle violet hum.',
  },
  rainy: {
    sunny: 'a tender, rain-washed tower still answers the dark with gold.',
    breezy: 'deep blue reflection opens into clear and forgiving air.',
    electric: 'melancholy turns luminous, flashing bright across the swells.',
    rainy: 'blue glass honors every quiet weight you carried today.',
    stormy: 'heavy water meets a defiant flare cutting through the squall.',
    foggy: 'rain-dark stone asks only for softness until morning arrives.',
  },
  stormy: {
    sunny: 'even a weathered tower can crown the night in amber grace.',
    breezy: 'tension inside the stone loosens into a steady coastal breath.',
    electric: 'raw pressure transforms into crackling, unstoppable brilliance.',
    rainy: 'fierce resolve cools into honest, healing blue light.',
    stormy: 'crimson thunder guards the headland without blinking.',
    foggy: 'after the gale inside the stone, mist gathers to let you heal.',
  },
  foggy: {
    sunny: 'a weary tower still lifts a warm lantern for wandering ships.',
    breezy: 'soft fatigue drifts away on cool sea-breeze light.',
    electric: 'drowsy lavender glass catches a sudden spark of wonder.',
    rainy: 'hazy edges blur gently into deep, restorative blue.',
    stormy: 'quiet exhaustion hides a stubborn ember waiting to flare.',
    foggy: 'soft mist inside and out grants you permission to pause.',
  },
};

export function generatePoeticReflection(
  sky: MoodId,
  tower: MoodId,
  beam: MoodId
): { line1: string; line2: string; auraTitle: string } {
  if (isRareAuraCombo(sky, tower, beam)) {
    return {
      auraTitle: 'Solar Tempest Prism',
      line1: 'Sunbreak, salt-rain, and midnight lightning share one lantern tonight—',
      line2: 'you carry storm and wonder in the same luminous breath.',
    };
  }

  if (sky === tower && tower === beam) {
    const monochrome: Record<MoodId, { title: string; l1: string; l2: string }> = {
      sunny: {
        title: 'Pure Solstice Gold',
        l1: 'Every pane burns with unguarded warmth from sea to lantern,',
        l2: 'casting a golden refuge across the entire horizon.',
      },
      breezy: {
        title: 'Halcyon Sea Glass',
        l1: 'Mint tide, cool stone, and steady glow move in one easy rhythm,',
        l2: 'nothing hurried, nothing forced beneath the quiet stars.',
      },
      electric: {
        title: 'Prism Surge',
        l1: 'Cyan and violet pulse through every shard of midnight glass,',
        l2: 'turning the headland into a beacon of pure momentum.',
      },
      rainy: {
        title: 'Midnight Tidewater',
        l1: 'Deep ocean blue fills sky, stone, and beam with quiet honesty,',
        l2: 'a lantern that keeps watch even through long, reflective hours.',
      },
      stormy: {
        title: 'Crimson Gale',
        l1: 'Thunder crowns the tower while crimson light cuts the swell,',
        l2: 'a fierce, unbroken signal standing tall against the pressure.',
      },
      foggy: {
        title: 'Velvet Harbour Mist',
        l1: 'Lavender haze softens every sharp angle of the headland,',
        l2: 'holding the night gently while your spirit gathers strength.',
      },
    };
    const m = monochrome[sky];
    return { auraTitle: m.title, line1: m.l1, line2: m.l2 };
  }

  const auraTitles: Record<MoodId, string> = {
    sunny: 'Amber Beacon',
    breezy: 'Tidal Calm',
    electric: 'Neon Pulse',
    rainy: 'Blue Horizon',
    stormy: 'Gale Watch',
    foggy: 'Mist Lantern',
  };

  return {
    auraTitle: `${MOOD_MAP[sky].name} · ${auraTitles[beam]}`,
    line1: SKY_IMAGERY[sky],
    line2: TOWER_BEAM_CLOSING[tower][beam],
  };
}

export function computeCommunityPulse(sky: MoodId, tower: MoodId, beam: MoodId): { mood: MoodDefinition; percent: number }[] {
  // Incorporate player's 3-zone selection into a realistic global pulse distribution
  const weights: Record<MoodId, number> = {
    sunny: 24,
    breezy: 21,
    electric: 18,
    rainy: 16,
    stormy: 11,
    foggy: 10,
  };

  weights[sky] += 1.5;
  weights[tower] += 1.5;
  weights[beam] += 1.5;

  const total = Object.values(weights).reduce((sum, v) => sum + v, 0);
  const raw = MOODS.map((mood) => ({
    mood,
    exact: (weights[mood.id] / total) * 100,
    percent: Math.round((weights[mood.id] / total) * 100),
  }));

  // Adjust rounding drift so percentages sum to exactly 100%
  const diff = 100 - raw.reduce((sum, item) => sum + item.percent, 0);
  if (diff !== 0) {
    raw.sort((a, b) => (b.exact - b.percent) - (a.exact - a.percent));
    raw[0].percent += diff;
  }

  return raw
    .map(({ mood, percent }) => ({ mood, percent }))
    .sort((a, b) => b.percent - a.percent);
}

export function buildConstellationDays(todayPrimaryMood: MoodId, isRare: boolean): ConstellationDay[] {
  return [
    { day: 1, label: 'Day 1', theme: 'The Midnight Lighthouse', moodId: todayPrimaryMood, x: 56, y: 182, isToday: true, isRare },
    { day: 2, label: 'Day 2', theme: 'Sunken Observatory', moodId: null, x: 108, y: 122 },
    { day: 3, label: 'Day 3', theme: 'Glass Archipelago', moodId: null, x: 162, y: 146 },
    { day: 4, label: 'Day 4', theme: 'Clockwork Windmill', moodId: null, x: 204, y: 84 },
    { day: 5, label: 'Day 5', theme: 'Lantern Viaduct', moodId: null, x: 256, y: 112 },
    { day: 6, label: 'Day 6', theme: 'Aurora Cathedral', moodId: null, x: 304, y: 66 },
    { day: 7, label: 'Day 7', theme: 'Celestial Compass', moodId: null, x: 344, y: 130 },
  ];
}
