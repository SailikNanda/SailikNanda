import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CITY_CONFIG,
  computeCityStats,
  formatCompactContributions,
  getTowerPalette,
  renderCityCardSvg,
} from './renderCityCard';

test('formatCompactContributions formats thousands compactly like Image #2', () => {
  assert.equal(formatCompactContributions(1913), '1.9K');
  assert.equal(formatCompactContributions(2000), '2K');
  assert.equal(formatCompactContributions(850), '850');
  assert.equal(formatCompactContributions(0), '0');
});

test('computeCityStats calculates exact stats from SailikNanda live calendar', () => {
  const stats = computeCityStats(DEFAULT_CITY_CONFIG.weeks);
  assert.equal(stats.total, 1913);
  assert.equal(stats.activeDays, 144);
  assert.equal(stats.busiestDay, 147);
});

test('getTowerPalette shifts from deep teal flat slab to luminous icy mint skyscraper', () => {
  const empty = getTowerPalette(0, 147);
  const low = getTowerPalette(3, 147);
  const peak = getTowerPalette(147, 147);

  assert.equal(empty.top, '#1d6c6d');
  assert.equal(low.top, '#3ec2b2');
  assert.equal(peak.top, '#c9faf2');
});

test('renderCityCardSvg emits valid SVG with all Image #2 labels and isometric polygons', () => {
  const svg = renderCityCardSvg(DEFAULT_CITY_CONFIG);

  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.endsWith('</svg>'));
  assert.match(svg, /CONTRIBUTION CITY/);
  assert.match(svg, />1\.9K<\/text>/);
  assert.match(svg, /contributions in the last year/);
  assert.match(svg, /144 active days/);
  assert.match(svg, /Busiest day: 147/);
  assert.match(svg, /@sailiknanda/);
  assert.match(svg, /<polygon points=/);
  assert.match(svg, /@keyframes cityRise/);
  assert.match(svg, /animation:\s*cityRise\s+6400ms\s+linear\s+infinite\s+both/);
  assert.match(svg, /translateY\(var\(--rise-y\)\)/);
  assert.match(svg, /clip-path="url\(#bc-/);
  assert.doesNotMatch(svg, /opacity:\s*0/);
  assert.match(svg, /class="city-bldg"/);
});

test('renderCityCardSvg omits rising animation keyframes when animated is false', () => {
  const staticSvg = renderCityCardSvg({ ...DEFAULT_CITY_CONFIG, animated: false });
  assert.doesNotMatch(staticSvg, /@keyframes cityRise/);
  assert.doesNotMatch(staticSvg, /class="city-bldg"/);
});
