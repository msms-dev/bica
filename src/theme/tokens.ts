// Bica design tokens: "A viagem". Sky and deep tram-line blue, tram yellow for what's next and rewards,
// green for Validado, and one colour per kind of word.
import type { Part } from '../course/types.ts';

export const colors = {
  /** Light sky: behind lesson screens and pages you tap into. */
  bg: '#F4F8FC',
  /** Deeper sky: behind the four tab screens, where the journey happens. */
  sky: '#DCEBFA',
  surface: '#FFFFFF',
  surfaceInset: '#EEF4FB',
  border: '#D3DEEC',
  borderStrong: '#9FB6D3',
  /** The solid "ledge" under raised cards and buttons. */
  ledge: '#B9CBE2',
  ink: '#1E2430',
  inkSoft: '#3D4452',
  muted: '#5A6170',
  faint: '#9AA3B2',
  accent: '#1D4E89',
  accentDark: '#123563',
  accentTint: '#EAF1FA',
  onAccent: '#FFFFFF',
  tram: '#F4B400',
  tramDark: '#C99200',
  tramTint: '#FFF3C7',
  tramInk: '#4A3500',
  river: '#8FB2DE',
  hill: '#C4D9F1',
  good: '#237A39',
  goodDark: '#1A5E2B',
  goodTint: '#DFF2E3',
  goodInk: '#1F5A2C',
  warn: '#B34A22',
  warnTint: '#FFF1EA',
  bad: '#D2453B',
  badDark: '#A8322A',
  badTint: '#FDE3E0',
  badInk: '#8E2A22',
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
  /** Headings and Portuguese sentences (it used to be a serif; now bold sans). */
  serif: 'IBMPlexSans_700Bold',
  bold: 'IBMPlexSans_700Bold',
  /** Tickets, stamps and stop numbers. */
  cond: 'IBMPlexSansCondensed_600SemiBold',
  condBold: 'IBMPlexSansCondensed_700Bold',
  /** Small data like verb endings: the condensed face, not a monospace. */
  mono: 'IBMPlexSansCondensed_600SemiBold',
  monoBold: 'IBMPlexSansCondensed_700Bold',
} as const;

export const space = { xs: 4, sm: 8, md: 14, card: 16, screen: 20 } as const;
export const radius = { sm: 8, md: 12, lg: 16, xl: 20 } as const;
