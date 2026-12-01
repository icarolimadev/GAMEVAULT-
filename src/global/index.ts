import { colors } from './colors';
import { fonts, typography } from './typography';
import { radii, spacing } from './spacing';

export { colors, fonts, typography, radii, spacing };
export type { ThemeColor } from './colors';
export type { TypographyVariant } from './typography';

export const theme = { colors, fonts, typography, radii, spacing } as const;
