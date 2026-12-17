import { Checkbox, Host } from '@expo/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/icon';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Todo } from '@/lib/todos';

export function TodoRow({
  todo,
  selected,
  onToggle,
  onPress,
}: {
  todo: Todo;
  selected: boolean;
  onToggle: (completed: boolean) => void;
  onPress: () => void;
}) {
  const colors = useTheme();

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: selected ? colors.backgroundSelected : colors.backgroundElement,
          borderColor: selected ? colors.accent : colors.border,
        },
      ]}>
      <View style={styles.check}>
        <Host matchContents seedColor={colors.accent}>
          <Checkbox
            value={todo.completed}
            onValueChange={onToggle}
            testID={`toggle-${todo.id}`}
          />
        </Host>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${todo.title}`}
        onPress={onPress}
        style={({ pressed }) => [styles.body, { opacity: pressed ? 0.7 : 1 }]}>
        <Text
          numberOfLines={2}
          style={[
            styles.title,
            {
              color: todo.completed ? colors.completed : colors.text,
              fontFamily: Fonts?.rounded,
              textDecorationLine: todo.completed ? 'line-through' : 'none',
            },
          ]}>
          {todo.title}
        </Text>
        {todo.notes ? (
          <Text numberOfLines={1} style={[styles.notes, { color: colors.textSecondary }]}>
            {todo.notes}
          </Text>
        ) : null}
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${todo.title}`}
        hitSlop={8}
        onPress={onPress}
        style={styles.edit}>
        <Icon sf="pencil" md="edit" color={colors.textSecondary} size={18} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    borderRadius: 18,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingRight: 8,
    paddingLeft: 4,
  },
  check: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
    paddingVertical: 12,
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
  },
  notes: {
    fontSize: 14,
    lineHeight: 18,
  },
  edit: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
