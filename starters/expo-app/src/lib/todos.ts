export type Todo = {
  id: string;
  title: string;
  notes: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
};

export type TodoFilter = 'open' | 'done' | 'all';

export function createId(now = Date.now()): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${now.toString(36)}-${rand}`;
}

export function createTodo(title: string, notes = '', now = Date.now()): Todo | null {
  const trimmed = title.trim();
  if (!trimmed) return null;
  return {
    id: createId(now),
    title: trimmed,
    notes: notes.trim(),
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}

export function withCompleted(todo: Todo, completed: boolean, now = Date.now()): Todo {
  if (todo.completed === completed) return todo;
  return { ...todo, completed, updatedAt: now };
}

export function updateTodo(
  todo: Todo,
  patch: { title?: string; notes?: string },
  now = Date.now(),
): Todo | null {
  const title = (patch.title ?? todo.title).trim();
  if (!title) return null;
  const notes = (patch.notes ?? todo.notes).trim();
  if (title === todo.title && notes === todo.notes) return todo;
  return { ...todo, title, notes, updatedAt: now };
}

export function sortTodos(todos: readonly Todo[]): Todo[] {
  return [...todos].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return b.createdAt - a.createdAt;
  });
}

export function filterTodos(todos: readonly Todo[], filter: TodoFilter): Todo[] {
  const sorted = sortTodos(todos);
  if (filter === 'open') return sorted.filter((todo) => !todo.completed);
  if (filter === 'done') return sorted.filter((todo) => todo.completed);
  return sorted;
}

export function todoCounts(todos: readonly Todo[]): { open: number; done: number } {
  let open = 0;
  let done = 0;
  for (const todo of todos) {
    if (todo.completed) done += 1;
    else open += 1;
  }
  return { open, done };
}

function isTodo(value: unknown): value is Todo {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === 'string' &&
    row.id.length > 0 &&
    typeof row.title === 'string' &&
    row.title.trim().length > 0 &&
    typeof row.notes === 'string' &&
    typeof row.completed === 'boolean' &&
    typeof row.createdAt === 'number' &&
    Number.isFinite(row.createdAt) &&
    typeof row.updatedAt === 'number' &&
    Number.isFinite(row.updatedAt)
  );
}

export function parseTodos(raw: string | null | undefined): Todo[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTodo).map((todo) => ({
      ...todo,
      title: todo.title.trim(),
      notes: todo.notes.trim(),
    }));
  } catch {
    return [];
  }
}

export function serializeTodos(todos: readonly Todo[]): string {
  return JSON.stringify(todos);
}
