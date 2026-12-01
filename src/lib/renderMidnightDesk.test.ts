import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MIDNIGHT_DESK_CONFIG,
  renderMidnightDeskSvg,
} from './renderMidnightDesk';

test('renderMidnightDeskSvg emits valid 1200x675 cinema banner with embedded image and caption', () => {
  const svg = renderMidnightDeskSvg(DEFAULT_MIDNIGHT_DESK_CONFIG);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675"'));
  assert.ok(svg.includes('href="/assets/custom-profile/midnight-desk.jpg"'));
  assert.ok(svg.includes('Keep Coding. Keep Growing.'));
  assert.ok(svg.includes('@sailiknanda'));
  assert.ok(svg.includes('@keyframes mdAmberPulse'));
  assert.ok(!svg.includes('<script'));
});

test('renderMidnightDeskSvg hides bottom caption overlay when showCaption is false', () => {
  const svg = renderMidnightDeskSvg({
    ...DEFAULT_MIDNIGHT_DESK_CONFIG,
    showCaption: false,
  });
  assert.ok(svg.includes('href="/assets/custom-profile/midnight-desk.jpg"'));
  assert.ok(!svg.includes('url(#mdBottomScrim)'));
  assert.ok(!svg.includes('LATE-NIGHT BUILDER'));
});

test('renderMidnightDeskSvg omits CSS keyframes when animated is false', () => {
  const svg = renderMidnightDeskSvg({
    ...DEFAULT_MIDNIGHT_DESK_CONFIG,
    animated: false,
  });
  assert.ok(!svg.includes('@keyframes mdAmberPulse'));
});

test('renderMidnightDeskSvg escapes custom XML characters safely', () => {
  const svg = renderMidnightDeskSvg({
    ...DEFAULT_MIDNIGHT_DESK_CONFIG,
    headline: 'Build <AI> & Ship',
    handleBadge: '@sailik&dev',
  });
  assert.ok(svg.includes('Build &lt;AI&gt; &amp; Ship'));
  assert.ok(svg.includes('@sailik&amp;dev'));
});
