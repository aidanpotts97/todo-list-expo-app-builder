import { readItem, writeItem } from '@/lib/todo-storage';
import {
  createTodo,
  parseTodos,
  serializeTodos,
  updateTodo,
  withCompleted,
  type Todo,
} from '@/lib/todos';

const STORAGE_KEY = 'todos.v1';

type Listener = () => void;

const listeners = new Set<Listener>();
let snapshot: Todo[] = [];
let loaded = false;
let loadError: string | null = null;

function readRaw(): string | null {
  return readItem(STORAGE_KEY);
}

function writeRaw(value: string) {
  writeItem(STORAGE_KEY, value);
}

function notify() {
  listeners.forEach((listener) => listener());
}

function commit(next: Todo[]) {
  snapshot = next;
  try {
    writeRaw(serializeTodos(next));
    loadError = null;
  } catch {
    loadError = 'Could not save tasks on this phone.';
  }
  notify();
}

function ensureLoaded() {
  if (loaded) return;
  loaded = true;
  try {
    snapshot = parseTodos(readRaw());
    loadError = null;
  } catch {
    snapshot = [];
    loadError = 'Could not read saved tasks.';
  }
}

export const todoStore = {
  get(): Todo[] {
    ensureLoaded();
    return snapshot;
  },
  getError(): string | null {
    ensureLoaded();
    return loadError;
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  reload() {
    loaded = false;
    ensureLoaded();
    notify();
  },
  add(title: string, notes = ''): Todo | null {
    ensureLoaded();
    const todo = createTodo(title, notes);
    if (!todo) return null;
    commit([todo, ...snapshot]);
    return todo;
  },
  update(id: string, patch: { title?: string; notes?: string }) {
    ensureLoaded();
    let changed = false;
    const next = snapshot.map((todo) => {
      if (todo.id !== id) return todo;
      const updated = updateTodo(todo, patch);
      if (!updated || updated === todo) return todo;
      changed = true;
      return updated;
    });
    if (changed) commit(next);
  },
  setCompleted(id: string, completed: boolean) {
    ensureLoaded();
    let changed = false;
    const next = snapshot.map((todo) => {
      if (todo.id !== id) return todo;
      const updated = withCompleted(todo, completed);
      if (updated === todo) return todo;
      changed = true;
      return updated;
    });
    if (changed) commit(next);
  },
  remove(id: string) {
    ensureLoaded();
    const next = snapshot.filter((todo) => todo.id !== id);
    if (next.length === snapshot.length) return;
    commit(next);
  },
};
