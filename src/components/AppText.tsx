import { Text, type TextProps } from 'react-native';
import { colors, typography, type ThemeColor, type TypographyVariant } from '../global';

export type AppTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: ThemeColor;
};

export function AppText({ variant = 'body', color = 'navy', style, ...props }: AppTextProps) {
  return <Text {...props} style={[typography[variant], { color: colors[color] }, style]} />;
}
