import { expect, test } from 'bun:test';
import { layoutMode, listPaneWidth, screenPadding, summarySize, usesSplitLayout } from './layout';

test('folded cover', () => {
  expect(layoutMode(320, 700)).toBe('folded');
});

test('normal phone', () => {
  expect(layoutMode(390, 844)).toBe('phone');
});

test('landscape phone', () => {
  expect(layoutMode(844, 390)).toBe('landscape');
});

test('unfolded window', () => {
  expect(layoutMode(1000, 700)).toBe('unfolded');
});

test('split layout on landscape and unfolded only', () => {
  expect(usesSplitLayout('folded')).toBe(false);
  expect(usesSplitLayout('phone')).toBe(false);
  expect(usesSplitLayout('landscape')).toBe(true);
  expect(usesSplitLayout('unfolded')).toBe(true);
});

test('padding and pane width follow the mode', () => {
  expect(screenPadding('folded')).toBeLessThan(screenPadding('phone'));
  expect(screenPadding('phone')).toBeLessThan(screenPadding('unfolded'));
  expect(listPaneWidth('unfolded')).toBeGreaterThan(listPaneWidth('landscape'));
  expect(summarySize('folded')).toBeLessThan(summarySize('phone'));
  expect(summarySize('phone')).toBeLessThan(summarySize('unfolded'));
});
