import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { deleteTask, tasks } from './index.js';

const initialTasks = [...tasks];

// Cada test parte de la lista original.
beforeEach(() => {
  tasks.splice(0, tasks.length, ...initialTasks);
});

test('deleteTask elimina la tarea y devuelve true si el id existe', () => {
  assert.equal(deleteTask(2), true);
  assert.deepEqual(tasks.map((task) => task.id), [1, 3]);
});

test('deleteTask devuelve false y no modifica la lista si el id no existe', () => {
  assert.equal(deleteTask(99), false);
  assert.deepEqual(tasks, initialTasks);
});
