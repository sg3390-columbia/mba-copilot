import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chatTitle } from './chat-title.ts';

test('a chat is named after the topic of its first question', () => {
  assert.equal(chatTitle('Can you help me understand the five forces?'), 'Five forces');
  assert.equal(chatTitle('What is WACC?'), 'WACC');
});

test('long questions are cut to five words', () => {
  assert.equal(chatTitle('Pricing strategy for a new subscription product launch'), 'Pricing strategy for a new…');
});

test('a question that is all filler keeps its words', () => {
  assert.equal(chatTitle('hello'), 'Hello');
});
