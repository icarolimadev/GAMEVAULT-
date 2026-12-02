import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import type { ComponentProps } from 'react';
import { colors, type ThemeColor } from '../global';

const icons = { gamepad: 'sports-esports', search: 'search', arrowLeft: 'arrow-back', chevronRight: 'chevron-right', star: 'star' } as const;
export type IconName = keyof typeof icons;
export type AppIconProps = Omit<ComponentProps<typeof MaterialIcons>, 'name' | 'color'> & { name: IconName; color?: ThemeColor };

export function AppIcon({ name, color = 'navy', size = 24, ...props }: AppIconProps) {
  return <MaterialIcons accessible={false} {...props} name={icons[name]} size={size} color={colors[color]} />;
}
