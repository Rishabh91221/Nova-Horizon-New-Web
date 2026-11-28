// Run with: node --test src/lib/kanban-drop.test.ts  (Node 22.18+ strips types natively)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adjacentStatus, dropCheck, isKanbanStatus, isOverLimit } from './kanban-drop.ts';

test('same-column drop always passes, even when full', () => {
  const r = dropCheck({ from: 'doing', to: 'doing', countInTarget: 5, limit: 2, targetLabel: 'Doing' });
  assert.equal(r.ok, true);
});

test('no limit means any drop passes', () => {
  const r = dropCheck({ from: 'todo', to: 'done', countInTarget: 999, limit: null, targetLabel: 'Done' });
  assert.equal(r.ok, true);
});

test('drop into a column below its limit passes', () => {
  const r = dropCheck({ from: 'todo', to: 'doing', countInTarget: 1, limit: 2, targetLabel: 'Doing' });
  assert.equal(r.ok, true);
});

test('drop into a full column is refused with a message naming the column and limit', () => {
  const r = dropCheck({ from: 'todo', to: 'doing', countInTarget: 2, limit: 2, targetLabel: 'Doing' });
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.message, 'Doing is full (limit 2). Move a card out first.');
});

test('boundary: count one below the limit passes, equal to the limit refuses', () => {
  assert.equal(dropCheck({ from: 'todo', to: 'done', countInTarget: 3, limit: 4, targetLabel: 'Done' }).ok, true);
  assert.equal(dropCheck({ from: 'todo', to: 'done', countInTarget: 4, limit: 4, targetLabel: 'Done' }).ok, false);
});

test('adjacentStatus moves one column and stops at the edges', () => {
  assert.equal(adjacentStatus('todo', 1), 'doing');
  assert.equal(adjacentStatus('blocked', 1), 'done');
  assert.equal(adjacentStatus('done', -1), 'blocked');
  assert.equal(adjacentStatus('todo', -1), null);
  assert.equal(adjacentStatus('done', 1), null);
});

test('isKanbanStatus accepts only the four columns', () => {
  assert.equal(isKanbanStatus('blocked'), true);
  assert.equal(isKanbanStatus('archived'), false);
  assert.equal(isKanbanStatus(undefined), false);
});

test('isOverLimit is false with no limit and true only above it', () => {
  assert.equal(isOverLimit(10, null), false);
  assert.equal(isOverLimit(2, 2), false);
  assert.equal(isOverLimit(3, 2), true);
});
