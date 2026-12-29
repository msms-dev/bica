// Bica design tokens: Monty's calm cream notebook with azulejo blue, plus tram yellow for rewards
// and one colour per kind of word.
import type { Part } from '../course/types.ts';

export const colors = {
  bg: '#FAF7F0',
  surface: '#FFFFFF',
  surfaceInset: '#F3EFE6',
  border: '#DDD5C4',
  borderStrong: '#C9C0AD',
  gridLine: '#ECE6DA',
  ink: '#1E2430',
  inkSoft: '#3D4452',
  muted: '#5A6170',
  accent: '#1D4E89',
  accentDark: '#123563',
  accentTint: '#EEF2F8',
  onAccent: '#FFFFFF',
  tram: '#F4B400',
  tramDark: '#C99200',
  tramTint: '#FFF3C7',
  tramInk: '#4A3500',
  paperLine: 'rgba(29,78,137,0.09)',
  paperCurve: 'rgba(29,78,137,0.10)',
  /** The dark stones of the calçada pattern, kept very faint. */
  calcada: 'rgba(60,52,40,0.055)',
  good: '#2F7D46',
  goodTint: '#E5F2E8',
  warn: '#B34A22',
  warnTint: '#FFF1EA',
  bad: '#B3261E',
  badTint: '#FBE4E2',
} as const;

/** Each kind of word has a fill (behind the word) and an ink (the word itself). */
export const partColor: Record<Part, { fill: string; ink: string; bar: string; label: string }> = {
  pronoun: { fill: '#E4DAFF', ink: '#4A2F96', bar: '#6B4FC4', label: 'pronoun' },
  verb: { fill: '#FFDCCD', ink: '#9A3612', bar: '#D2541F', label: 'verb' },
  noun: { fill: '#D6E4FA', ink: '#17406F', bar: '#1D4E89', label: 'noun' },
  adjective: { fill: '#D5EEDC', ink: '#245433', bar: '#2F7D46', label: 'describing word' },
  little: { fill: '#FBEFC4', ink: '#6B4E00', bar: '#B08300', label: 'little function word' },
};

export const fonts = {
  sans: 'IBMPlexSans_400Regular',
  sansMedium: 'IBMPlexSans_500Medium',
  sansSemi: 'IBMPlexSans_600SemiBold',
  serif: 'IBMPlexSerif_500Medium',
  mono: 'JetBrainsMono_500Medium',
  monoBold: 'JetBrainsMono_700Bold',
} as const;

export const space = { xs: 4, sm: 8, md: 14, card: 16, screen: 20 } as const;
export const radius = { sm: 8, md: 12, lg: 16 } as const;
