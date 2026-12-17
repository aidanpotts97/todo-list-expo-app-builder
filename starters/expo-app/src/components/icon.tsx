import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';

type MaterialName = ComponentProps<typeof MaterialIcons>['name'];

export function Icon({
  sf,
  md,
  color,
  size = 22,
}: {
  sf: string;
  md: MaterialName;
  color: string;
  size?: number;
}) {
  if (process.env.EXPO_OS === 'ios') {
    return (
      <SymbolView
        name={sf as never}
        tintColor={color}
        size={size}
        style={{ width: size, height: size }}
      />
    );
  }
  return <MaterialIcons name={md} color={color} size={size} />;
}
