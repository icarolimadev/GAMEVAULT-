export const colors = {
  navy: '#101E36',
  blue: '#2459D3',
  white: '#FFFFFF',
  bg: '#F3F6FB',
  muted: '#64748B',
  line: '#DCE4EF',
  gold: '#D97706',
} as const;

export type ThemeColor = keyof typeof colors;
