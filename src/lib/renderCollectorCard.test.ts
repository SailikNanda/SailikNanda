import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SAILIK_CONFIG,
  computeRarity,
  escapeXml,
  formatCount,
  renderCollectorCardSvg,
  renderLanguageIcon,
} from './renderCollectorCard';

test('formatCount adds US thousand separators and clamps negatives', () => {
  assert.equal(formatCount(1913), '1,913');
  assert.equal(formatCount(10), '10');
  assert.equal(formatCount(-5), '0');
});

test('escapeXml protects SVG text and attributes from XML injection', () => {
  assert.equal(escapeXml('A & B <tag> "quote"'), 'A &amp; B &lt;tag&gt; &quot;quote&quot;');
});

test('computeRarity derives expected tiers from stars and contributions', () => {
  assert.equal(computeRarity(10, 1913), 'COMMON');
  assert.equal(computeRarity(50, 1000), 'RARE');
  assert.equal(computeRarity(200, 1000), 'EPIC');
  assert.equal(computeRarity(600, 1000), 'LEGENDARY');
});

test('renderLanguageIcon outputs distinct vector icons for JS, Python, CSS and fallbacks', () => {
  const js = renderLanguageIcon('JavaScript', 71, 319);
  const py = renderLanguageIcon('Python', 71, 349);
  const css = renderLanguageIcon('CSS', 71, 379);
  const rust = renderLanguageIcon('Rust', 71, 379);

  assert.match(js, /#f7df1e/);
  assert.match(js, />JS<\/text>/);
  assert.match(py, /#63b3ed/);
  assert.match(py, /#ffd43b/);
  assert.match(css, /#7e57c2/);
  assert.match(rust, />RU<\/text>/);
});

test('renderCollectorCardSvg embeds all Image #1 visual elements and dynamic stats', () => {
  const svg = renderCollectorCardSvg(DEFAULT_SAILIK_CONFIG);

  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(svg.endsWith('</svg>'));
  assert.match(svg, /Sailik Nanda/);
  assert.match(svg, /@sailiknanda/);
  assert.match(svg, /COLLECTOR&#39;S EDITION · 2026/);
  assert.match(svg, /COMMON · 6 REPOS · SINCE 2025/);
  assert.match(svg, /JavaScript · Python developer/);
  assert.match(svg, /41 PWR/);
  assert.match(svg, /31 PWR/);
  assert.match(svg, /13 PWR/);
  assert.match(svg, /1,913/);
  assert.match(svg, /STARS/);
  assert.match(svg, /FOLLOWERS/);
  assert.match(svg, /CONTRIBUTIONS/);
  assert.match(svg, /DAY STREAK/);
  assert.match(svg, /rotate\(1\.1 240 228\)/);
});

test('renderCollectorCardSvg reflects live edits to stats and handle prefix', () => {
  const svg = renderCollectorCardSvg({
    ...DEFAULT_SAILIK_CONFIG,
    handle: 'sailiknanda',
    stars: 42,
    contributions: 2500,
    footerLabel: '',
  });

  assert.match(svg, /@sailiknanda/);
  assert.match(svg, />42<\/text>/);
  assert.match(svg, />2,500<\/text>/);
  assert.doesNotMatch(svg, /github\.com\/SailikNanda/);
});

test('renderCollectorCardSvg embeds clean float and hover animation CSS without glossy sweep', () => {
  const animatedSvg = renderCollectorCardSvg({ ...DEFAULT_SAILIK_CONFIG, animated: true });
  const staticSvg = renderCollectorCardSvg({ ...DEFAULT_SAILIK_CONFIG, animated: false });

  assert.match(animatedSvg, /@keyframes holoFloat/);
  assert.match(animatedSvg, /\.holo-card-anim:hover/);
  assert.doesNotMatch(animatedSvg, /holoSweep/);
  assert.doesNotMatch(staticSvg, /@keyframes holoFloat/);
});
