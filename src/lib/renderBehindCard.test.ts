import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BEHIND_CONFIG,
  computeBehindStats,
  getBehindLevel,
  renderBehindCardSvg,
} from './renderBehindCard';

test('computeBehindStats derives exact 58-day longest shoot and 1,913 total scenes', () => {
  const stats = computeBehindStats(DEFAULT_BEHIND_CONFIG.weeks);
  assert.equal(stats.longestStreak, 58);
  assert.equal(stats.total, 1913);
  assert.equal(stats.maxDay, 147);
});

test('getBehindLevel maps peak activity days to level 4 champagne gold', () => {
  assert.equal(getBehindLevel(0, 147), 0);
  assert.equal(getBehindLevel(4, 147), 1);
  assert.equal(getBehindLevel(20, 147), 2);
  assert.equal(getBehindLevel(55, 147), 3);
  assert.equal(getBehindLevel(77, 147), 4);
  assert.equal(getBehindLevel(147, 147), 4);
});

test('renderBehindCardSvg emits valid cinema gold SVG matching Pic #4 labels and stats', () => {
  const svg = renderBehindCardSvg(DEFAULT_BEHIND_CONFIG);

  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.endsWith('</svg>'));
  assert.match(svg, /BEHIND THE SCENES · 26 WEEKS/);
  assert.match(svg, /DAYS ON SET/);
  assert.match(svg, /3 days/);
  assert.match(svg, /LONGEST SHOOT/);
  assert.match(svg, /58 days/);
  assert.match(svg, /SCENES THIS YEAR/);
  assert.match(svg, /1,913/);
  assert.match(svg, /@keyframes goldReveal/);
  assert.match(svg, /animation:\s*goldReveal\s+5800ms\s+linear\s+infinite\s+both/);
  assert.match(svg, /#f5d87e/);
});

test('renderBehindCardSvg omits animation CSS when animated is false', () => {
  const staticSvg = renderBehindCardSvg({ ...DEFAULT_BEHIND_CONFIG, animated: false });
  assert.doesNotMatch(staticSvg, /@keyframes goldReveal/);
  assert.doesNotMatch(staticSvg, /class="bts-cell"/);
});
