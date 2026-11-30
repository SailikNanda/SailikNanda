import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRarity,
  escapeXml,
  formatNumber,
  generateCollectorCardSvg,
  type CollectorCardData,
} from './collectorCard';

const sampleData: CollectorCardData = {
  name: 'Sailik Nanda',
  username: 'sailiknanda',
  editionYear: 2026,
  subtitle: 'JavaScript · Python developer',
  rarity: 'COMMON',
  repoCount: 6,
  sinceYear: 2025,
  stars: 10,
  followers: 1,
  contributions: 1913,
  dayStreak: 3,
  languages: [
    { name: 'JavaScript', pwr: 41 },
    { name: 'Python', pwr: 31 },
    { name: 'CSS', pwr: 13 },
  ],
  avatarHref: '/avatar.png',
};

test('escapeXml escapes special XML characters safely', () => {
  assert.equal(escapeXml('<Sailik & "Nanda">'), '&lt;Sailik &amp; &quot;Nanda&quot;&gt;');
});

test('formatNumber formats thousands cleanly', () => {
  assert.equal(formatNumber(1913), '1,913');
  assert.equal(formatNumber(10), '10');
  assert.equal(formatNumber(-5), '0');
});

test('computeRarity scales with stars and contributions', () => {
  assert.equal(computeRarity(10, 1913), 'COMMON');
  assert.equal(computeRarity(25, 2500), 'EPIC');
  assert.equal(computeRarity(50, 5000), 'LEGENDARY');
});

test('generateCollectorCardSvg emits valid SVG with all Image #1 fields', () => {
  const svg = generateCollectorCardSvg(sampleData);
  assert.ok(svg.startsWith('<svg '));
  assert.ok(svg.endsWith('</svg>'));
  assert.ok(svg.includes('Sailik Nanda'));
  assert.ok(svg.includes('@sailiknanda'));
  assert.ok(svg.includes("COLLECTOR'S EDITION  ·  2026"));
  assert.ok(svg.includes('COMMON  ·  6 REPOS  ·  SINCE 2025'));
  assert.ok(svg.includes('JavaScript'));
  assert.ok(svg.includes('41 PWR'));
  assert.ok(svg.includes('Python'));
  assert.ok(svg.includes('31 PWR'));
  assert.ok(svg.includes('CSS'));
  assert.ok(svg.includes('13 PWR'));
  assert.ok(svg.includes('1,913'));
  assert.ok(svg.includes('DAY STREAK'));
  assert.ok(svg.includes('rotate(1.15, 229, 245)'));
});

test('generateCollectorCardSvg updates dynamically when stats change', () => {
  const updated = generateCollectorCardSvg({
    ...sampleData,
    dayStreak: 42,
    contributions: 3456,
    username: '@SailikNanda',
  });
  assert.ok(updated.includes('@sailiknanda'));
  assert.ok(updated.includes('3,456'));
  assert.ok(updated.includes('>42<'));
});
