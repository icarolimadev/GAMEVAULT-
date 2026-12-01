import { ArrowLeft, ChevronRight, Gamepad2, Search, Star, type LucideProps } from 'lucide-react-native';
import { colors, type ThemeColor } from '../global';

const icons = { gamepad: Gamepad2, search: Search, arrowLeft: ArrowLeft, chevronRight: ChevronRight, star: Star } as const;
export type IconName = keyof typeof icons;
export type AppIconProps = Omit<LucideProps, 'color'> & { name: IconName; color?: ThemeColor };

export function AppIcon({ name, color = 'navy', size = 24, strokeWidth = 2, ...props }: AppIconProps) {
  const Icon = icons[name];
  return <Icon accessible={false} {...props} size={size} strokeWidth={strokeWidth} color={colors[color]} />;
}
