import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { TodoFilter } from '@/lib/todos';

const FILTERS: { id: TodoFilter; label: string }[] = [
  { id: 'open', label: 'Open' },
  { id: 'done', label: 'Done' },
  { id: 'all', label: 'All' },
];

export function FilterBar({
  value,
  counts,
  onChange,
}: {
  value: TodoFilter;
  counts: { open: number; done: number };
  onChange: (filter: TodoFilter) => void;
}) {
  const colors = useTheme();
  const totals = { open: counts.open, done: counts.done, all: counts.open + counts.done };

  return (
    <View style={styles.row}>
      {FILTERS.map((filter) => {
        const selected = value === filter.id;
        return (
          <Pressable
            key={filter.id}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => onChange(filter.id)}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: selected ? colors.accent : colors.backgroundElement,
                borderColor: selected ? colors.accent : colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}>
            <Text
              style={[
                styles.label,
                { color: selected ? colors.onAccent : colors.text, fontFamily: Fonts?.rounded },
              ]}>
              {filter.label} {totals[filter.id]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 36,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
});
