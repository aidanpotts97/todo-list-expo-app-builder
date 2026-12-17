import { useSyncExternalStore } from 'react';

import { todoStore } from '@/lib/todo-store';
import type { Todo } from '@/lib/todos';

const emptyTodos: Todo[] = [];

export function useTodos() {
  // The server snapshot stays empty so saved tasks do not disagree with the first HTML.
  const todos = useSyncExternalStore(todoStore.subscribe, todoStore.get, () => emptyTodos);
  const error = useSyncExternalStore(todoStore.subscribe, todoStore.getError, () => null);
  return { todos, error, reload: todoStore.reload };
}
