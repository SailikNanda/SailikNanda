import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BIO_SHOWCASE_CONFIG,
  LUXURY_FINISHES,
  render3DExtrudedTitle,
  renderAboutBioSvg,
  renderHeroTitleSvg,
  renderProjectsShowcaseSvg,
  renderSkillsShowcaseSvg,
  resolveLuxuryFinish,
} from './renderBioShowcase';

test('renderHeroTitleSvg emits flowing-gradient display banner with SMIL animation', () => {
  const svg = renderHeroTitleSvg('Sailik Nanda', true);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="148"'));
  assert.ok(svg.includes("I'm Sailik Nanda"));
  assert.ok(svg.includes('<animate attributeName="x1"'));
  assert.ok(!svg.includes('<script'));
});

test('render3DExtrudedTitle builds single-color glowing 3D neon extrusion stack without gradients', () => {
  const palette = resolveLuxuryFinish('neon-cyan');
  const titleSvg = render3DExtrudedTitle({
    text: 'ABOUT SAILIK NANDA',
    x: 42,
    y: 112,
    fontSize: 42,
    letterSpacing: 2.2,
    depth: 5,
    neonColor: palette.neon,
    coreColor: palette.neonCore,
    extrudeStops: palette.extrudeStops,
    wideGlowFilterId: 'abNeonWide',
    tightGlowFilterId: 'abNeonTight',
    pulseClassName: 'ab-neon-pulse',
  });
  const textMatches = titleSvg.match(/<text/g) ?? [];
  // 1 wide neon halo + 5 solid 3D extrusion layers + 1 tight neon rim + 1 illuminated core = 8
  assert.equal(textMatches.length, 8);
  assert.ok(titleSvg.includes('LuxuryDisplay'));
  assert.ok(titleSvg.includes(palette.neon));
  assert.ok(titleSvg.includes(palette.neonCore));
  assert.ok(!titleSvg.includes('linearGradient'));
});

test('renderAboutBioSvg emits single-color 3D neon typography, zero linearGradients, and smooth animations', () => {
  const svg = renderAboutBioSvg(DEFAULT_BIO_SHOWCASE_CONFIG);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="672"'));
  assert.ok(svg.includes('data:font/woff2;base64,'));
  assert.ok(svg.includes('ABOUT SAILIK NANDA'));
  assert.ok(svg.includes('The Story Behind'));
  assert.ok(svg.includes('B.Tech, MAKAUT — Information Technology'));
  assert.ok(svg.includes('West Bengal, India'));
  assert.ok(svg.includes('@keyframes abNeonPulse'));
  assert.ok(svg.includes('@keyframes abSlabFloat'));
  assert.ok(svg.includes('id="abNeonWide"'));
  assert.ok(!svg.includes('<linearGradient'));
  assert.ok(!svg.includes('<script'));
});

test('renderAboutBioSvg omits animations when animated is false and supports alternate single-color neon themes', () => {
  const svg = renderAboutBioSvg({
    ...DEFAULT_BIO_SHOWCASE_CONFIG,
    animated: false,
    finish: 'neon-rose',
  });
  assert.ok(!svg.includes('@keyframes ab3dFloat'));
  assert.ok(!svg.includes('@keyframes abNeonPulse'));
  assert.ok(!svg.includes('<animate '));
  assert.ok(svg.includes(LUXURY_FINISHES['neon-rose'].neon));
});

test('renderProjectsShowcaseSvg emits single-color 3D neon header, ERA stage, and 3 floating monoliths without linearGradients', () => {
  const svg = renderProjectsShowcaseSvg({ animated: true, finish: 'neon-cyan' });
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="712"'));
  assert.ok(svg.includes('data:font/woff2;base64,'));
  assert.ok(svg.includes('FEATURED &amp; PUBLIC PROJECTS'));
  assert.ok(svg.includes('Curated Works'));
  assert.ok(svg.includes('ERA : PERSONAL AI AGENT'));
  assert.ok(svg.includes('FINERA'));
  assert.ok(svg.includes('AURORA VIDGRAB'));
  assert.ok(svg.includes('ERA PROMPTS'));
  assert.ok(svg.includes('@keyframes psNeonPulse'));
  assert.ok(svg.includes('@keyframes psFloat'));
  assert.ok(!svg.includes('<linearGradient'));
  assert.ok(!svg.includes('<script'));
});

test('renderSkillsShowcaseSvg emits single-color 3D neon header, 12 skill monoliths, and 3 exploration pedestals without linearGradients', () => {
  const svg = renderSkillsShowcaseSvg({ animated: true, finish: 'neon-violet' });
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="694"'));
  assert.ok(svg.includes('data:font/woff2;base64,'));
  assert.ok(svg.includes('SKILLS &amp; TECH STACK'));
  assert.ok(svg.includes('Craft &amp; Mastery'));
  assert.ok(svg.includes('PYTHON'));
  assert.ok(svg.includes('PYTORCH'));
  assert.ok(svg.includes('DOCKER'));
  assert.ok(svg.includes('MACHINE LEARNING'));
  assert.ok(svg.includes('ARTIFICIAL INTELLIGENCE'));
  assert.ok(svg.includes('VOICE-BASED AGENT'));
  assert.ok(svg.includes('@keyframes skNeonPulse'));
  assert.ok(svg.includes('@keyframes skWaveFloat'));
  assert.ok(svg.includes(LUXURY_FINISHES['neon-violet'].neon));
  assert.ok(!svg.includes('<linearGradient'));
  assert.ok(!svg.includes('<script'));
});
