import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_CODING_ROOM_CONFIG,
  renderCodingRoomSvg,
  renderDevIconSvg,
} from './renderCodingRoom';

test('renderDevIconSvg produces inline developer-at-laptop SVG badge', () => {
  const icon = renderDevIconSvg(34);
  assert.match(icon, /^<svg[^>]+width="34" height="34"/);
  assert.match(icon, /viewBox="0 0 36 36"/);
});

test('renderCodingRoomSvg emits 960x540 animated pixel-art SVG without scripts', () => {
  const svg = renderCodingRoomSvg(DEFAULT_CODING_ROOM_CONFIG);
  assert.match(svg, /^<svg[^>]+width="960" height="540" viewBox="0 0 960 540"/);
  assert.match(svg, /shape-rendering="crispEdges"/);
  assert.match(svg, /@keyframes crRainFall/);
  assert.match(svg, /@keyframes crCursorBlink/);
  assert.match(svg, /@keyframes crHeadBob/);
  assert.match(svg, /@keyframes crLedFlicker/);
  assert.match(svg, /@keyframes crSteamRise/);
  assert.match(svg, /SAILIK NANDA · LIVE CODING ROOM/);
  assert.doesNotMatch(svg, /<script/i);
});

test('renderCodingRoomSvg omits CSS keyframes when animated is false', () => {
  const svg = renderCodingRoomSvg({
    ...DEFAULT_CODING_ROOM_CONFIG,
    animated: false,
  });
  assert.doesNotMatch(svg, /@keyframes crRainFall/);
  assert.doesNotMatch(svg, /@keyframes crHeadBob/);
});

test('renderCodingRoomSvg escapes custom name and screen status safely', () => {
  const svg = renderCodingRoomSvg({
    ...DEFAULT_CODING_ROOM_CONFIG,
    name: 'Sailik <Dev> & Co',
    screenStatusLine: 'BUILD <OK> & LIVE',
  });
  assert.match(svg, /SAILIK &lt;DEV&gt; &amp; CO · LIVE CODING ROOM/);
  assert.match(svg, /BUILD &lt;OK&gt; &amp; LIVE/);
});
