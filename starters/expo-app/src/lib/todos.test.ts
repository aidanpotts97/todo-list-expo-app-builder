import { expect, test } from 'bun:test';

import {
  createTodo,
  filterTodos,
  parseTodos,
  serializeTodos,
  sortTodos,
  todoCounts,
  updateTodo,
  withCompleted,
  type Todo,
} from './todos';

function sample(partial: Partial<Todo> & Pick<Todo, 'id' | 'title'>): Todo {
  return {
    notes: '',
    completed: false,
    createdAt: 1,
    updatedAt: 1,
    ...partial,
  };
}

test('createTodo trims and rejects a blank title', () => {
  expect(createTodo('   ')).toBeNull();
  const todo = createTodo('  Buy milk  ', '  oat  ', 1_700_000_000_000);
  expect(todo?.title).toBe('Buy milk');
  expect(todo?.notes).toBe('oat');
  expect(todo?.completed).toBe(false);
  expect(todo?.createdAt).toBe(1_700_000_000_000);
});

test('update and complete keep identity when nothing changed', () => {
  const todo = sample({ id: 'a', title: 'Write tests' });
  expect(updateTodo(todo, { title: 'Write tests' })).toBe(todo);
  expect(updateTodo(todo, { title: '   ' })).toBeNull();
  expect(withCompleted(todo, false)).toBe(todo);
  const done = withCompleted(todo, true, 20);
  expect(done.completed).toBe(true);
  expect(done.updatedAt).toBe(20);
  const renamed = updateTodo(todo, { title: 'Write more tests', notes: 'today' }, 30);
  expect(renamed?.title).toBe('Write more tests');
  expect(renamed?.notes).toBe('today');
});

test('sort keeps open tasks ahead of completed ones', () => {
  const todos = [
    sample({ id: 'old', title: 'Old', createdAt: 1 }),
    sample({ id: 'done', title: 'Done', completed: true, createdAt: 50 }),
    sample({ id: 'new', title: 'New', createdAt: 10 }),
  ];
  expect(sortTodos(todos).map((todo) => todo.id)).toEqual(['new', 'old', 'done']);
  expect(filterTodos(todos, 'open').map((todo) => todo.id)).toEqual(['new', 'old']);
  expect(filterTodos(todos, 'done').map((todo) => todo.id)).toEqual(['done']);
  expect(todoCounts(todos)).toEqual({ open: 2, done: 1 });
});

test('parseTodos drops corrupt rows and round-trips the rest', () => {
  expect(parseTodos(null)).toEqual([]);
  expect(parseTodos('not json')).toEqual([]);
  expect(parseTodos('{"title":"nope"}')).toEqual([]);
  const todo = sample({ id: 'a', title: 'Keep', notes: 'yes', createdAt: 2, updatedAt: 3 });
  const raw = serializeTodos([todo, { ...todo, id: '', title: 'drop' } as Todo]);
  expect(parseTodos(raw)).toEqual([todo]);
});
