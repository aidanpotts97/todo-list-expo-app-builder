import { Button, Checkbox, Host } from '@expo/ui';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Todo } from '@/lib/todos';

export function TodoEditor({
  todo,
  padding,
  onChangeTitle,
  onChangeNotes,
  onToggle,
  onDelete,
}: {
  todo: Todo;
  padding: number;
  onChangeTitle: (title: string) => void;
  onChangeNotes: (notes: string) => void;
  onToggle: (completed: boolean) => void;
  onDelete: () => void;
}) {
  return (
    <ScrollView
      style={styles.scroll}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={[styles.scrollContent, { padding, paddingBottom: padding + 40 }]}>
      <EditorForm
        key={todo.id}
        todo={todo}
        onChangeTitle={onChangeTitle}
        onChangeNotes={onChangeNotes}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    </ScrollView>
  );
}

function EditorForm({
  todo,
  onChangeTitle,
  onChangeNotes,
  onToggle,
  onDelete,
}: {
  todo: Todo;
  onChangeTitle: (title: string) => void;
  onChangeNotes: (notes: string) => void;
  onToggle: (completed: boolean) => void;
  onDelete: () => void;
}) {
  const colors = useTheme();
  const [title, setTitle] = useState(todo.title);
  const [notes, setNotes] = useState(todo.notes);
  const titleMissing = title.trim().length === 0;

  return (
    <View style={styles.form}>
      <Text style={[styles.kicker, { color: colors.textSecondary, fontFamily: Fonts?.rounded }]}>
        Task
      </Text>
      <TextInput
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (text.trim()) onChangeTitle(text);
        }}
        onBlur={() => {
          if (!title.trim()) setTitle(todo.title);
        }}
        placeholder="Title"
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel="Task title"
        style={[
          styles.input,
          styles.titleInput,
          {
            color: colors.text,
            backgroundColor: colors.backgroundElement,
            borderColor: titleMissing ? colors.danger : colors.border,
            fontFamily: Fonts?.rounded,
          },
        ]}
      />
      {titleMissing ? (
        <Text style={[styles.error, { color: colors.danger }]}>A task needs a title.</Text>
      ) : null}
      <TextInput
        value={notes}
        onChangeText={(text) => {
          setNotes(text);
          onChangeNotes(text);
        }}
        placeholder="Notes"
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel="Task notes"
        multiline
        textAlignVertical="top"
        style={[
          styles.input,
          styles.notes,
          {
            color: colors.text,
            backgroundColor: colors.backgroundElement,
            borderColor: colors.border,
          },
        ]}
      />
      <View
        style={[
          styles.toggleRow,
          { backgroundColor: colors.backgroundElement, borderColor: colors.border },
        ]}>
        <Host matchContents seedColor={colors.accent} style={styles.toggleHost}>
          <Checkbox label="Completed" value={todo.completed} onValueChange={onToggle} />
        </Host>
      </View>
      <Host matchContents seedColor={colors.danger} style={styles.deleteHost}>
        <Button variant="outlined" label="Delete task" onPress={onDelete} />
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
    gap: 12,
  },
  form: {
    gap: 12,
  },
  kicker: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 16,
    borderCurve: 'continuous',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    lineHeight: 22,
  },
  titleInput: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600',
  },
  notes: {
    minHeight: 120,
  },
  error: {
    fontSize: 13,
    lineHeight: 18,
  },
  toggleRow: {
    borderRadius: 16,
    borderCurve: 'continuous',
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  toggleHost: {
    alignSelf: 'flex-start',
  },
  deleteHost: {
    alignSelf: 'flex-start',
    marginTop: 8,
  },
});
