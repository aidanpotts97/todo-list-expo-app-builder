import { Stack } from 'expo-router/stack';
import { useState, useSyncExternalStore } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FilterBar } from '@/components/filter-bar';
import { MarkReady } from '@/components/mark-ready';
import { TodoComposer } from '@/components/todo-composer';
import { TodoEditor } from '@/components/todo-editor';
import { TodoRow } from '@/components/todo-row';
import { Fonts, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useTodos } from '@/hooks/use-todos';
import { hapticSelect, hapticSuccess, hapticWarning } from '@/lib/haptics';
import { layoutMode, listPaneWidth, screenPadding, summarySize, usesSplitLayout } from '@/lib/layout';
import { todoStore } from '@/lib/todo-store';
import { filterTodos, todoCounts, type Todo, type TodoFilter } from '@/lib/todos';

const subscribeOnce = () => () => {};

export default function TodosScreen() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  // False during server render and hydration, then true. Keeps the first HTML and the client in agreement.
  const hasMeasured = useSyncExternalStore(subscribeOnce, () => true, () => false);
  const mode = hasMeasured ? layoutMode(width, height) : 'phone';
  const split = usesSplitLayout(mode);
  const padding = screenPadding(mode);
  const { todos, error, reload } = useTodos();
  const [filter, setFilter] = useState<TodoFilter>('open');
  const [editorId, setEditorId] = useState<string | null>(null);

  const counts = todoCounts(todos);
  const visible = filterTodos(todos, filter);
  const editor = todos.find((todo) => todo.id === editorId) ?? null;
  const summary =
    counts.open === 0 ? 'All clear' : counts.open === 1 ? '1 open' : `${counts.open} open`;

  function addTask(title: string) {
    const created = todoStore.add(title);
    if (!created) return;
    hapticSuccess();
    setFilter('open');
    if (split) setEditorId(created.id);
  }

  function toggle(todo: Todo, completed: boolean) {
    todoStore.setCompleted(todo.id, completed);
    hapticSelect();
  }

  function confirmDelete(todo: Todo) {
    hapticWarning();
    const message = `"${todo.title}" will be removed from this phone.`;
    const remove = () => {
      todoStore.remove(todo.id);
      if (editorId === todo.id) setEditorId(null);
    };
    const confirm = (globalThis as { confirm?: (text: string) => boolean }).confirm;
    if (process.env.EXPO_OS === 'web' && confirm) {
      if (confirm(`Delete this task?\n\n${message}`)) remove();
      return;
    }
    Alert.alert('Delete this task?', message, [
      { text: 'Keep', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: remove },
    ]);
  }

  const list = (
    <View style={split ? { width: listPaneWidth(mode) } : styles.fill}>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.listContent,
          { paddingHorizontal: padding, gap: Spacing.two },
          visible.length === 0 ? styles.emptyGrow : null,
        ]}
        ListHeaderComponent={
          <View style={styles.header}>
            <View
              style={[styles.modePill, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
              <View style={[styles.modeDot, { backgroundColor: colors.accent }]} />
              <Text
                testID="layout-mode"
                accessibilityLabel={`layout-mode ${mode}`}
                style={[styles.mode, { color: colors.textSecondary }]}>
                {mode}
              </Text>
            </View>
            <Text
              style={[
                styles.summary,
                { color: colors.text, fontFamily: Fonts?.rounded, fontSize: summarySize(mode), lineHeight: summarySize(mode) + 6 },
              ]}>
              {summary}
            </Text>
            {error ? (
              <View style={[styles.errorBox, { backgroundColor: colors.backgroundElement }]}>
                <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text>
                <Pressable accessibilityRole="button" onPress={reload}>
                  <Text style={[styles.retry, { color: colors.accent }]}>Try again</Text>
                </Pressable>
              </View>
            ) : null}
            <FilterBar value={filter} counts={counts} onChange={setFilter} />
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <View
              style={[
                styles.emptyMark,
                { borderColor: colors.accent, backgroundColor: colors.backgroundSelected },
              ]}
            />
            <Text style={[styles.emptyTitle, { color: colors.text, fontFamily: Fonts?.rounded }]}>
              {todos.length === 0
                ? 'No tasks yet'
                : filter === 'done'
                  ? 'Nothing completed yet'
                  : 'No open tasks'}
            </Text>
            <Text style={[styles.emptyBody, { color: colors.textSecondary }]}>
              {todos.length === 0
                ? 'Add one below. It stays on this phone.'
                : 'Switch filters, or add something new.'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TodoRow
            todo={item}
            selected={item.id === editorId}
            onPress={() => setEditorId(item.id)}
            onToggle={(completed) => toggle(item, completed)}
          />
        )}
      />
      <TodoComposer
        onAdd={addTask}
        paddingBottom={Math.max(insets.bottom, 12)}
        paddingHorizontal={padding}
        stacked={mode === 'folded'}
      />
    </View>
  );

  const editorPane = editor ? (
    <TodoEditor
      todo={editor}
      padding={padding}
      onChangeTitle={(title) => todoStore.update(editor.id, { title, notes: editor.notes })}
      onChangeNotes={(notes) => todoStore.update(editor.id, { title: editor.title, notes })}
      onToggle={(completed) => toggle(editor, completed)}
      onDelete={() => confirmDelete(editor)}
    />
  ) : (
    <View style={[styles.placeholder, { padding }]}>
      <Text style={[styles.emptyTitle, { color: colors.text, fontFamily: Fonts?.rounded }]}>
        Select a task
      </Text>
      <Text style={[styles.emptyBody, { color: colors.textSecondary }]}>
        The list stays on the left. Edits on the right are saved on this phone.
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={[styles.fill, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <MarkReady />
      <Stack.Screen
        options={{
          title: 'Todos',
          headerLargeTitle: mode === 'phone' || mode === 'unfolded',
        }}
      />
      <View style={[styles.body, split ? styles.split : null]}>
        {list}
        {split ? (
          <View style={[styles.editorPane, { borderLeftColor: colors.border }]}>{editorPane}</View>
        ) : null}
      </View>
      <Modal
        visible={!split && editor !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setEditorId(null)}>
        <KeyboardAvoidingView
          style={[styles.fill, { backgroundColor: colors.background, paddingTop: Platform.OS === 'ios' ? 8 : insets.top }]}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.sheetHeader}>
            <Text style={[styles.sheetTitle, { color: colors.text, fontFamily: Fonts?.rounded }]}>
              Edit task
            </Text>
            <Pressable accessibilityRole="button" onPress={() => setEditorId(null)} hitSlop={8}>
              <Text style={[styles.done, { color: colors.accent }]}>Done</Text>
            </Pressable>
          </View>
          {editor ? (
            <TodoEditor
              todo={editor}
              padding={padding}
              onChangeTitle={(title) => todoStore.update(editor.id, { title, notes: editor.notes })}
              onChangeNotes={(notes) => todoStore.update(editor.id, { title: editor.title, notes })}
              onToggle={(completed) => toggle(editor, completed)}
              onDelete={() => confirmDelete(editor)}
            />
          ) : null}
        </KeyboardAvoidingView>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  body: {
    flex: 1,
  },
  split: {
    flexDirection: 'row',
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 16,
  },
  emptyGrow: {
    flexGrow: 1,
  },
  header: {
    gap: 10,
    paddingBottom: 8,
  },
  modePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  modeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  mode: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  summary: {
    fontWeight: '700',
  },
  errorBox: {
    borderRadius: 14,
    borderCurve: 'continuous',
    padding: 12,
    gap: 6,
  },
  errorText: {
    fontSize: 14,
    lineHeight: 20,
  },
  retry: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
  empty: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 28,
  },
  emptyMark: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
  },
  emptyBody: {
    fontSize: 16,
    lineHeight: 22,
  },
  editorPane: {
    flex: 1,
    borderLeftWidth: StyleSheet.hairlineWidth,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    gap: 8,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  sheetTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
  },
  done: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
  },
});
