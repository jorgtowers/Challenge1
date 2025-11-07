import tasksReducer, { addTask, removeTask, clearAll } from '../store/tasksSlice';

test('addTask agrega un task', () => {
  const state = { items: [] as any[] };
  const next = tasksReducer(state, addTask({ description: 'Prueba' }));
  expect(next.items.length).toBe(1);
  expect(next.items[0].description).toBe('Prueba');
});

test('removeTask elimina por id', () => {
  const initial = { items: [{ id: '1', description: 'A' }] };
  const next = tasksReducer(initial as any, removeTask({ id: '1' } as any));
  expect(next.items.length).toBe(0);
});

test('clearAll vacía', () => {
  const initial = { items: [{ id: '1', description: 'A' }] };
  const next = tasksReducer(initial as any, clearAll());
  expect(next.items.length).toBe(0);
});
