import { Button, Host } from '@expo/ui';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

export function TodoComposer({
  onAdd,
  paddingBottom,
  paddingHorizontal,
  stacked = false,
}: {
  onAdd: (title: string) => void;
  paddingBottom: number;
  paddingHorizontal: number;
  stacked?: boolean;
}) {
  const colors = useTheme();
  const [draft, setDraft] = useState('');
  const canAdd = draft.trim().length > 0;

  function submit() {
    if (!canAdd) return;
    onAdd(draft);
    setDraft('');
  }

  return (
    <View
      style={[
        styles.bar,
        stacked ? styles.stacked : null,
        {
          paddingBottom,
          paddingHorizontal,
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
      ]}>
      <TextInput
        value={draft}
        onChangeText={setDraft}
        onSubmitEditing={submit}
        placeholder="Add a task"
        placeholderTextColor={colors.textSecondary}
        returnKeyType="done"
        blurOnSubmit={false}
        accessibilityLabel="New task"
        testID="new-task-input"
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.backgroundElement,
            borderColor: colors.border,
          },
        ]}
      />
      <Host matchContents seedColor={colors.accent}>
        <Button label="Add" disabled={!canAdd} onPress={submit} testID="add-task" />
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    maxWidth: '100%',
  },
  stacked: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  input: {
    flex: 1,
    minWidth: 0,
    width: '100%',
    minHeight: 48,
    borderRadius: 14,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    fontSize: 16,
  },
});
