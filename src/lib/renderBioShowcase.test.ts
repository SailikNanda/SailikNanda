import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BIO_SHOWCASE_CONFIG,
  renderAboutBioSvg,
  renderHeroTitleSvg,
  renderProjectsShowcaseSvg,
} from './renderBioShowcase';

test('renderHeroTitleSvg emits large 56px flowing-gradient display banner with SMIL animation', () => {
  const svg = renderHeroTitleSvg('Sailik Nanda', true);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="148"'));
  assert.ok(svg.includes("I'm Sailik Nanda"));
  assert.ok(svg.includes('font-size="56"'));
  assert.ok(svg.includes('<animate attributeName="x1"'));
  assert.ok(svg.includes('@keyframes htFloat'));
  assert.ok(!svg.includes('<script'));
});

test('renderAboutBioSvg emits large 44px animated title and 18.5px kinetic bio statements', () => {
  const svg = renderAboutBioSvg(DEFAULT_BIO_SHOWCASE_CONFIG);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="622"'));
  assert.ok(svg.includes('font-size="44"'));
  assert.ok(svg.includes('About Sailik Nanda'));
  assert.ok(svg.includes('B.Tech, MAKAUT — Information Technology'));
  assert.ok(svg.includes('West Bengal, India'));
  assert.ok(svg.includes('<animate attributeName="x1"'));
  assert.ok(svg.includes('@keyframes abLineGlide'));
  assert.ok(!svg.includes('<script'));
});

test('renderAboutBioSvg omits animations when animated is false', () => {
  const svg = renderAboutBioSvg({ ...DEFAULT_BIO_SHOWCASE_CONFIG, animated: false });
  assert.ok(!svg.includes('@keyframes abLineGlide'));
  assert.ok(!svg.includes('<animate '));
});

test('renderProjectsShowcaseSvg emits large 40px header, 38px ERA flagship, and floating repo cards', () => {
  const svg = renderProjectsShowcaseSvg(true);
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="656"'));
  assert.ok(svg.includes('font-size="40"'));
  assert.ok(svg.includes('font-size="38"'));
  assert.ok(svg.includes('ERA: Personal AI Agent'));
  assert.ok(svg.includes('Finera'));
  assert.ok(svg.includes('Aurora VidGrab'));
  assert.ok(svg.includes('ERA Prompts'));
  assert.ok(svg.includes('@keyframes psFloat'));
  assert.ok(svg.includes('<animate attributeName="x1"'));
  assert.ok(!svg.includes('<script'));
});
