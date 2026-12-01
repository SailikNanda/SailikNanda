import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ACTIVITY_CONFIG,
  computeActivityStats,
  getActivityLevel,
  renderActivityCardSvg,
} from './renderActivityCard';

test('computeActivityStats derives exact yearly totals from SailikNanda calendar', () => {
  const stats = computeActivityStats(DEFAULT_ACTIVITY_CONFIG.weeks);
  assert.equal(stats.total, 1913);
  assert.equal(stats.activeDays, 144);
  assert.equal(stats.maxDay, 147);
});

test('getActivityLevel maps peak days (77, 129, 147) cleanly to level 4 electric cyan', () => {
  assert.equal(getActivityLevel(0, 147), 0);
  assert.equal(getActivityLevel(5, 147), 1);
  assert.equal(getActivityLevel(20, 147), 2);
  assert.equal(getActivityLevel(63, 147), 3);
  assert.equal(getActivityLevel(77, 147), 4);
  assert.equal(getActivityLevel(129, 147), 4);
  assert.equal(getActivityLevel(147, 147), 4);
});

test('renderActivityCardSvg emits valid aurora SVG matching Pic #3 labels and 53x7 grid', () => {
  const svg = renderActivityCardSvg(DEFAULT_ACTIVITY_CONFIG);

  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.endsWith('</svg>'));
  assert.match(svg, /Contribution Activity/);
  assert.match(svg, /1,913 contributions in the last year/);
  assert.match(svg, />Less<\/text>/);
  assert.match(svg, />More<\/text>/);
  assert.match(svg, /@keyframes cellPop/);
  assert.match(svg, /animation:\s*cellPop\s+5800ms\s+linear\s+infinite\s+both/);
  assert.match(svg, /class="act-cell"/);
  assert.match(svg, /#2ad0ff/);
});

test('renderActivityCardSvg omits wave animation CSS when animated is false', () => {
  const staticSvg = renderActivityCardSvg({ ...DEFAULT_ACTIVITY_CONFIG, animated: false });
  assert.doesNotMatch(staticSvg, /@keyframes cellPop/);
  assert.doesNotMatch(staticSvg, /class="act-cell"/);
});
