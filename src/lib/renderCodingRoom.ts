import { escapeXml } from './renderCollectorCard';

export interface CodingRoomConfig {
  greetingPrefix: string;
  name: string;
  screenStatusLine: string;
  mediaMode?: 'gif' | 'svg';
  gifSrc?: string;
  rainEnabled?: boolean;
  animated?: boolean;
}

export const DEFAULT_CODING_ROOM_GIF = '/assets/custom-profile/coding-room.gif';

export const DEFAULT_CODING_ROOM_CONFIG: CodingRoomConfig = {
  greetingPrefix: 'Hey',
  name: 'Sailik Nanda',
  screenStatusLine: 'ERA_OS // BUILDING...',
  mediaMode: 'gif',
  gifSrc: DEFAULT_CODING_ROOM_GIF,
  rainEnabled: true,
  animated: true,
};

/**
 * Crisp inline vector badge matching the developer-at-laptop icon
 * between "Hey" and "I'm Sailik Nanda" in Pic #5.
 */
export function renderDevIconSvg(size = 34): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
  <!-- Blue hoodie & cap silhouette -->
  <path d="M18 4C13.5 4 10.5 7 10.5 11.2V13.5H25.5V11.2C25.5 7 22.5 4 18 4Z" fill="#2580e8"/>
  <path d="M12.5 10.8H23.5V13.5H12.5V10.8Z" fill="#3fa3ff"/>
  <!-- Face & glasses -->
  <rect x="13" y="13.2" width="10" height="6.8" rx="3.4" fill="#d8e7ff"/>
  <rect x="14.2" y="15.2" width="3.1" height="2" rx="0.6" fill="#0f2544"/>
  <rect x="18.7" y="15.2" width="3.1" height="2" rx="0.6" fill="#0f2544"/>
  <rect x="17.2" y="15.8" width="1.6" height="0.8" fill="#0f2544"/>
  <!-- Shoulders -->
  <path d="M8 26.5C8 22.2 11.8 19.6 18 19.6C24.2 19.6 28 22.2 28 26.5V28H8V26.5Z" fill="#1d6cd4"/>
  <!-- Open silver laptop -->
  <rect x="9.5" y="21.5" width="17" height="10.5" rx="1.6" fill="#e6eef8" stroke="#607b9e" stroke-width="1.2"/>
  <circle cx="18" cy="26.7" r="1.4" fill="#607b9e"/>
  <rect x="6.5" y="31.5" width="23" height="2.2" rx="1.1" fill="#b9cae0"/>
</svg>`;
}

export function renderCodingRoomSvg(config: CodingRoomConfig): string {
  const isAnimated = config.animated !== false;
  const rainOn = config.rainEnabled !== false;
  const safeName = config.name.trim() || DEFAULT_CODING_ROOM_CONFIG.name;
  const safeStatus = config.screenStatusLine.trim() || DEFAULT_CODING_ROOM_CONFIG.screenStatusLine;

  // Venetian blind slats along the angled left window (perspective-matched to Pic #5)
  const blindSlats: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    const yLeft = -24 + i * 21;
    const yRight = -98 + i * 21;
    const slatH = 10;
    const gapH = 11;
    // Glowing cyan-mint light slit
    blindSlats.push(
      `<polygon points="0,${yLeft} 266,${yRight} 266,${yRight + gapH} 0,${yLeft + gapH}" fill="${
        i < 10 ? '#8ddbd0' : '#65b4ad'
      }" fill-opacity="${i < 8 ? '0.95' : '0.82'}"/>`
    );
    // Horizontal dark blind slat
    blindSlats.push(
      `<polygon points="0,${yLeft + gapH} 266,${yRight + gapH} 266,${yRight + gapH + slatH} 0,${
        yLeft + gapH + slatH
      }" fill="#1a3138"/>`
    );
    // Thin top highlight pixel line on each slat
    blindSlats.push(
      `<polygon points="0,${yLeft + gapH} 266,${yRight + gapH} 266,${yRight + gapH + 2} 0,${
        yLeft + gapH + 2
      }" fill="#355860"/>`
    );
  }

  // Animated rain streaks falling diagonally behind the window slats
  const rainSpecs = [
    { x: 24, y: 12, len: 34, dur: 1.15, del: 0 },
    { x: 56, y: 40, len: 42, dur: 0.95, del: -0.4 },
    { x: 92, y: -10, len: 38, dur: 1.25, del: -0.8 },
    { x: 124, y: 24, len: 44, dur: 1.05, del: -0.2 },
    { x: 158, y: -18, len: 36, dur: 0.9, del: -0.6 },
    { x: 190, y: 14, len: 40, dur: 1.18, del: -0.9 },
    { x: 222, y: -24, len: 34, dur: 1.0, del: -0.3 },
    { x: 248, y: 18, len: 38, dur: 1.12, del: -0.7 },
    { x: 40, y: 110, len: 32, dur: 1.08, del: -0.5 },
    { x: 108, y: 95, len: 40, dur: 0.92, del: -0.1 },
    { x: 174, y: 80, len: 36, dur: 1.22, del: -0.75 },
    { x: 236, y: 74, len: 34, dur: 0.98, del: -0.25 },
  ];
  const rainSvg = rainOn
    ? rainSpecs
        .map(
          (r) =>
            `<rect class="cr-rain" x="${r.x}" y="${r.y}" width="3" height="${r.len}" fill="#e1fffb" fill-opacity="0.72" style="${
              isAnimated ? `animation-duration:${r.dur}s;animation-delay:${r.del}s` : ''
            }"/>`
        )
        .join('')
    : '';

  // Retro mechanical keyboard key grid (angled on left desk beside coder)
  const kbKeys: string[] = [];
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 10; col += 1) {
      const kx = 290 + col * 11 - row * 4;
      const ky = 228 + col * 2.2 + row * 6.5;
      const isLit = (row === 1 && col >= 5) || (row === 2 && col >= 6);
      kbKeys.push(
        `<rect x="${kx.toFixed(1)}" y="${ky.toFixed(1)}" width="7" height="4" fill="${
          isLit ? '#92c4d4' : '#6c8788'
        }"/>`
      );
    }
  }

  // Pixel floor & desk dither blocks for authentic Kirokaze pixel texture
  const wallBricks: string[] = [];
  for (let i = 0; i < 14; i += 1) {
    const bx = 288 + (i % 7) * 86;
    const by = 18 + Math.floor(i / 7) * 56;
    wallBricks.push(`<rect x="${bx}" y="${by}" width="16" height="4" fill="#21353b" fill-opacity="0.55"/>`);
  }

  // CRT code lines inside monitor screen (angled parallelogram coordinates via transform matrix)
  const codeLineWidths = [68, 96, 54, 108, 82, 42, 92, 74, 104, 60];
  const codeLinesSvg = codeLineWidths
    .map((w, idx) => {
      const y = 12 + idx * 10;
      const color = idx === 0 ? '#a8f0ff' : idx % 3 === 0 ? '#8ed4ff' : '#d8f3ff';
      const delay = (idx * 0.28).toFixed(2);
      return `<rect class="cr-code-line" x="8" y="${y}" width="${w}" height="4" fill="${color}" style="${
        isAnimated ? `animation-delay:${delay}s` : ''
      }"/>`;
    })
    .join('');

  const animationCss = isAnimated
    ? `<style>
    .cr-rain {
      animation: crRainFall 1.05s linear infinite;
    }
    @keyframes crRainFall {
      0% { transform: translate(16px, -48px); opacity: 0; }
      18% { opacity: 0.78; }
      82% { opacity: 0.72; }
      100% { transform: translate(-26px, 210px); opacity: 0; }
    }

    .cr-crt-glow {
      animation: crGlowPulse 2.8s ease-in-out infinite;
    }
    @keyframes crGlowPulse {
      0%, 100% { opacity: 0.88; }
      35% { opacity: 1; }
      62% { opacity: 0.82; }
      80% { opacity: 0.96; }
    }

    .cr-cursor {
      animation: crCursorBlink 0.9s steps(1, end) infinite;
    }
    @keyframes crCursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }

    .cr-code-stream {
      animation: crCodeScroll 7.5s steps(10, end) infinite;
    }
    @keyframes crCodeScroll {
      0% { transform: translateY(0px); }
      100% { transform: translateY(-40px); }
    }

    .cr-code-line {
      animation: crLinePulse 2.6s steps(2, end) infinite;
    }
    @keyframes crLinePulse {
      0%, 100% { opacity: 0.95; }
      50% { opacity: 0.65; }
    }

    .cr-head {
      transform-origin: 492px 262px;
      animation: crHeadBob 1.9s ease-in-out infinite;
    }
    @keyframes crHeadBob {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      45% { transform: translateY(3px) rotate(1.1deg); }
      75% { transform: translateY(1px) rotate(-0.5deg); }
    }

    .cr-arm-right {
      transform-origin: 545px 316px;
      animation: crRightHand 1.4s steps(3, end) infinite;
    }
    @keyframes crRightHand {
      0%, 100% { transform: translate(0px, 0px); }
      33% { transform: translate(3px, -2px); }
      66% { transform: translate(-2px, 1px); }
    }

    .cr-arm-left {
      transform-origin: 422px 298px;
      animation: crLeftType 0.55s steps(2, end) infinite;
    }
    @keyframes crLeftType {
      0%, 100% { transform: translate(0px, 0px); }
      50% { transform: translate(-2px, -3px); }
    }

    .cr-led-green {
      animation: crLedSteady 3.2s steps(2, end) infinite;
    }
    @keyframes crLedSteady {
      0%, 88% { opacity: 1; }
      90%, 100% { opacity: 0.35; }
    }

    .cr-led-amber {
      animation: crLedFlicker 0.65s steps(2, end) infinite;
    }
    @keyframes crLedFlicker {
      0% { opacity: 1; }
      30% { opacity: 0.15; }
      55% { opacity: 0.95; }
      80% { opacity: 0.25; }
      100% { opacity: 1; }
    }

    .cr-led-red {
      animation: crLedSlow 1.8s steps(2, end) infinite;
    }
    @keyframes crLedSlow {
      0%, 55% { opacity: 1; }
      56%, 100% { opacity: 0.2; }
    }

    .cr-steam-1 {
      animation: crSteamRise 2.9s ease-out infinite;
    }
    .cr-steam-2 {
      animation: crSteamRise 2.9s ease-out 1.45s infinite;
    }
    @keyframes crSteamRise {
      0% { transform: translate(0px, 0px); opacity: 0; }
      25% { opacity: 0.65; }
      75% { transform: translate(4px, -22px); opacity: 0.35; }
      100% { transform: translate(-2px, -36px); opacity: 0; }
    }

    .cr-clock-sec {
      transform-origin: 650px 44px;
      animation: crClockTick 12s steps(12, end) infinite;
    }
    @keyframes crClockTick {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .cr-dust {
      animation: crDustFloat 6.5s ease-in-out infinite;
    }
    @keyframes crDustFloat {
      0%, 100% { transform: translate(0px, 0px); opacity: 0.3; }
      50% { transform: translate(12px, -10px); opacity: 0.85; }
    }

    @media (prefers-reduced-motion: reduce) {
      .cr-rain, .cr-crt-glow, .cr-cursor, .cr-code-stream, .cr-code-line,
      .cr-head, .cr-arm-right, .cr-arm-left, .cr-led-green, .cr-led-amber,
      .cr-led-red, .cr-steam-1, .cr-steam-2, .cr-clock-sec, .cr-dust {
        animation: none !important;
      }
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" fill="none" role="img" aria-label="${escapeXml(
    `${config.greetingPrefix} I'm ${safeName} — animated late-night pixel-art coding room`
  )}">
  ${animationCss}
  <defs>
    <clipPath id="crFrameClip">
      <rect x="0" y="0" width="960" height="540" rx="14"/>
    </clipPath>

    <clipPath id="crWindowClip">
      <polygon points="0,0 264,0 264,228 0,342"/>
    </clipPath>

    <clipPath id="crScreenClip">
      <rect x="0" y="0" width="128" height="106" rx="2"/>
    </clipPath>

    <clipPath id="crDeskTopClip">
      <polygon points="104,296 364,196 846,282 710,418 226,356"/>
    </clipPath>

    <linearGradient id="crNightSky" x1="0" y1="0" x2="260" y2="310" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#8de2d4"/>
      <stop offset="55%" stop-color="#4e9f9c"/>
      <stop offset="100%" stop-color="#224c54"/>
    </linearGradient>

    <linearGradient id="crWindowBeam" x1="120" y1="40" x2="410" y2="390" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#9bece0" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#5bb1ad" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="#14282e" stop-opacity="0"/>
    </linearGradient>

    <radialGradient id="crMonitorSpill" cx="614" cy="242" r="235" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2e8bff" stop-opacity="0.54"/>
      <stop offset="44%" stop-color="#1a5ee8" stop-opacity="0.26"/>
      <stop offset="78%" stop-color="#113499" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#0b151a" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="crDeskBlueGlow" cx="612" cy="326" r="158" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#3894ff" stop-opacity="0.92"/>
      <stop offset="46%" stop-color="#1c5be6" stop-opacity="0.56"/>
      <stop offset="82%" stop-color="#10369c" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#0e1e26" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="crCrtScreenGrad" x1="0" y1="0" x2="128" y2="106" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#267eff"/>
      <stop offset="55%" stop-color="#185ee0"/>
      <stop offset="100%" stop-color="#1043b8"/>
    </linearGradient>

    <linearGradient id="crVignette" x1="0" y1="0" x2="0" y2="540" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#060c10" stop-opacity="0.18"/>
      <stop offset="65%" stop-color="#060c10" stop-opacity="0"/>
      <stop offset="100%" stop-color="#050a0d" stop-opacity="0.48"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#crFrameClip)">
    <!-- Room Base Walls & Dark Floor -->
    <g shape-rendering="crispEdges">
      <rect x="0" y="0" width="960" height="540" fill="#101c22"/>
      <!-- Left wall -->
      <polygon points="0,0 292,0 292,262 0,388" fill="#23373d"/>
      <!-- Back wall -->
      <polygon points="292,0 960,0 960,340 292,262" fill="#293d42"/>
      <!-- Right wall corner depth -->
      <polygon points="824,0 960,0 960,540 824,440" fill="#18272d"/>
      <!-- Subtle pixel wall shading -->
      ${wallBricks.join('')}
      <!-- Baseboard trim -->
      <polygon points="0,378 292,254 292,266 0,390" fill="#16252a"/>
      <polygon points="292,254 824,316 824,328 292,266" fill="#18272c"/>
      <!-- Dark isometric floor -->
      <polygon points="0,388 292,262 960,340 960,540 0,540" fill="#0d171c"/>
      <polygon points="0,440 310,310 560,540 0,540" fill="#122026"/>
    </g>

    <!-- Left Window with Rain & Venetian Blinds -->
    <g shape-rendering="crispEdges">
      <!-- Deep window recess frame -->
      <polygon points="0,0 278,0 278,238 0,356" fill="#122126"/>
      <polygon points="264,0 278,0 278,238 264,228" fill="#324c51"/>
      <polygon points="0,342 264,228 278,238 0,360" fill="#4f6c6e"/>
      <!-- Sky & falling rain inside window clip -->
      <g clip-path="url(#crWindowClip)">
        <rect x="0" y="0" width="268" height="346" fill="url(#crNightSky)"/>
        <!-- Distant misty city silhouettes outside -->
        <rect x="14" y="130" width="38" height="190" fill="#3a7d80"/>
        <rect x="64" y="96" width="52" height="220" fill="#2f6c72"/>
        <rect x="132" y="114" width="44" height="200" fill="#37777b"/>
        <rect x="190" y="72" width="58" height="230" fill="#296169"/>
        <!-- Rain streaks -->
        ${rainSvg}
        <!-- Venetian blind slats -->
        ${blindSlats.join('')}
        <!-- Vertical blind pull cords -->
        <rect x="74" y="0" width="3" height="292" fill="#112228"/>
        <rect x="196" y="0" width="3" height="246" fill="#112228"/>
      </g>
    </g>

    <!-- Diagonal Moonlight Shafts & Projected Blind Stripes from Window -->
    <polygon points="0,78 264,0 442,272 110,418" fill="url(#crWindowBeam)"/>
    <g shape-rendering="crispEdges" fill="#8ae0d4" fill-opacity="0.11">
      <polygon points="278,42 344,70 344,80 278,52"/>
      <polygon points="278,66 344,94 344,104 278,76"/>
      <polygon points="278,90 344,118 344,128 278,100"/>
      <polygon points="278,114 344,142 344,152 278,124"/>
      <polygon points="278,138 344,166 344,176 278,148"/>
    </g>
    <g shape-rendering="crispEdges">
      <rect class="cr-dust" x="158" y="164" width="4" height="4" fill="#c7faf2" fill-opacity="0.55"/>
      <rect class="cr-dust" x="234" y="128" width="3" height="3" fill="#c7faf2" fill-opacity="0.45" style="${
        isAnimated ? 'animation-delay:2.1s' : ''
      }"/>
      <rect class="cr-dust" x="292" y="196" width="4" height="4" fill="#a8e8e0" fill-opacity="0.4" style="${
        isAnimated ? 'animation-delay:3.8s' : ''
      }"/>
    </g>

    <!-- Corkboard / Pinboard on Back Wall -->
    <g shape-rendering="crispEdges">
      <rect x="348" y="0" width="218" height="118" fill="#5e614e"/>
      <rect x="356" y="6" width="202" height="104" fill="#3c4642"/>
      <!-- Pinned documents & sticky notes -->
      <polygon points="374,14 426,18 422,88 370,84" fill="#b4bca8"/>
      <rect x="378" y="28" width="34" height="4" fill="#6f7a70"/>
      <rect x="378" y="38" width="28" height="4" fill="#6f7a70"/>
      <rect x="378" y="48" width="36" height="4" fill="#6f7a70"/>
      <rect x="394" y="12" width="6" height="6" fill="#d94e3f"/>

      <polygon points="436,36 476,32 480,96 440,100" fill="#c6ceb9"/>
      <rect x="444" y="48" width="24" height="4" fill="#768277"/>
      <rect x="444" y="58" width="28" height="4" fill="#768277"/>
      <rect x="444" y="68" width="20" height="4" fill="#768277"/>
      <rect x="454" y="30" width="6" height="6" fill="#e5b94c"/>

      <polygon points="488,12 544,18 538,84 482,78" fill="#aab5a2"/>
      <rect x="494" y="28" width="34" height="4" fill="#647269"/>
      <rect x="494" y="38" width="28" height="4" fill="#647269"/>
      <rect x="494" y="48" width="38" height="4" fill="#647269"/>
      <rect x="514" y="10" width="6" height="6" fill="#4eb6d9"/>

      <!-- Small yellow sticky note -->
      <rect x="418" y="72" width="22" height="24" fill="#c9b468"/>
    </g>

    <!-- Square Wall Clock with Ticking Hand -->
    <g shape-rendering="crispEdges">
      <rect x="614" y="8" width="72" height="72" fill="#4c5c5c"/>
      <rect x="620" y="14" width="60" height="60" fill="#1e2d32"/>
      <rect x="624" y="18" width="52" height="52" fill="#2c3e43"/>
      <!-- Hour tick marks -->
      <rect x="648" y="21" width="4" height="6" fill="#8fa8a6"/>
      <rect x="648" y="61" width="4" height="6" fill="#8fa8a6"/>
      <rect x="627" y="42" width="6" height="4" fill="#8fa8a6"/>
      <rect x="667" y="42" width="6" height="4" fill="#8fa8a6"/>
      <!-- Hour & minute hands (late night ~12:44 like Pic #5) -->
      <rect x="648" y="26" width="4" height="20" fill="#c2d6d0"/>
      <rect x="636" y="42" width="14" height="4" fill="#c2d6d0"/>
      <!-- Ticking second hand -->
      <rect class="cr-clock-sec" x="649" y="24" width="2" height="20" fill="#e05646"/>
      <rect x="648" y="42" width="4" height="4" fill="#f0f7f4"/>
    </g>

    <!-- Wall Power Outlets & Hanging Cables (Right Wall) -->
    <g shape-rendering="crispEdges">
      <rect x="852" y="212" width="24" height="36" fill="#465859"/>
      <rect x="858" y="218" width="12" height="10" fill="#1d2c30"/>
      <rect x="858" y="232" width="12" height="10" fill="#1d2c30"/>
    </g>
    <path d="M862 224 C878 260 886 300 842 332" stroke="#101b20" stroke-width="5" fill="none"/>
    <path d="M866 238 C896 276 902 320 846 362" stroke="#16242a" stroke-width="4" fill="none"/>

    <!-- Isometric Main L-Desk -->
    <g shape-rendering="crispEdges">
      <!-- Left Desk Wing Top -->
      <polygon points="104,296 364,196 490,236 226,356" fill="#495d5c"/>
      <!-- Main Center-Right Desk Top -->
      <polygon points="364,196 846,282 710,418 226,356" fill="#3f5353"/>
      <!-- Highlight strip along window-lit left edge -->
      <polygon points="104,296 364,196 382,202 126,306" fill="#637e7a"/>
      <!-- Desk front vertical thickness -->
      <polygon points="104,296 226,356 226,374 104,314" fill="#233337"/>
      <polygon points="226,356 710,418 710,438 226,374" fill="#1c2b2f"/>
      <polygon points="710,418 846,282 846,302 710,438" fill="#121e22"/>
      <!-- Under-desk deep shadow & legs -->
      <polygon points="226,374 710,438 710,540 226,540" fill="#0d171b"/>
      <polygon points="710,438 846,302 846,486 710,540" fill="#142228"/>
      <!-- Under-desk filing cabinet (bottom-left) -->
      <polygon points="88,322 256,392 256,540 88,486" fill="#1f2e33"/>
      <polygon points="106,352 242,408 242,462 106,406" fill="#293b40"/>
      <polygon points="154,392 194,408 194,418 154,402" fill="#4f6669"/>
      <polygon points="106,422 242,478 242,532 106,476" fill="#243439"/>
      <polygon points="154,462 194,478 194,488 154,472" fill="#4f6669"/>
      <!-- Bottom-right open storage crate with books/folders -->
      <polygon points="564,452 720,412 854,462 706,540 564,540" fill="#1b2a31"/>
      <polygon points="582,464 686,434 686,522 582,540" fill="#283c45"/>
      <polygon points="600,456 626,448 626,526 600,534" fill="#3a5261"/>
      <polygon points="632,448 656,440 656,518 632,526" fill="#2c414f"/>
      <polygon points="664,442 684,436 684,514 664,520" fill="#4b6472"/>
      <!-- Under-desk blue light bounce on crate rim -->
      <polygon points="564,452 720,412 728,418 572,460" fill="#2a5388"/>
    </g>

    <!-- Blue CRT Glow Pool Clipped Strictly to the Desk Top Surface -->
    <g clip-path="url(#crDeskTopClip)">
      <ellipse class="cr-crt-glow" cx="612" cy="326" rx="158" ry="86" fill="url(#crDeskBlueGlow)"/>
    </g>

    <!-- Left Desk Hardware Deck / Retro Modem Stack + LEDs -->
    <g shape-rendering="crispEdges">
      <!-- Bottom unit -->
      <polygon points="348,176 472,158 518,178 394,198" fill="#5b6e6c"/>
      <polygon points="348,176 394,198 394,224 348,202" fill="#2e3f42"/>
      <polygon points="394,198 518,178 518,204 394,224" fill="#3c4f51"/>
      <!-- Top cassette / modem unit -->
      <polygon points="366,144 468,128 506,146 404,162" fill="#6b7f7b"/>
      <polygon points="366,144 404,162 404,186 366,168" fill="#314346"/>
      <polygon points="404,162 506,146 506,170 404,186" fill="#425557"/>
      <!-- Blinking hardware status LEDs -->
      <rect class="cr-led-green" x="414" y="166" width="6" height="5" fill="#4ef28b"/>
      <rect class="cr-led-amber" x="426" y="164" width="6" height="5" fill="#f7b731"/>
      <rect class="cr-led-red" x="438" y="162" width="6" height="5" fill="#ff5252"/>
      <rect x="454" y="158" width="38" height="8" fill="#18262b"/>
      <rect x="412" y="202" width="88" height="8" fill="#1a292d"/>
    </g>

    <!-- Left Desk Notebook / Stack & Retro Mechanical Keyboard -->
    <g shape-rendering="crispEdges">
      <!-- Spiral notebook / manual on far left desk -->
      <polygon points="154,284 236,252 296,278 214,312" fill="#65807d"/>
      <polygon points="162,284 234,256 286,278 214,306" fill="#9db6ae"/>
      <polygon points="214,312 296,278 296,290 214,324" fill="#2a3c40"/>
      <!-- Mechanical Keyboard base -->
      <polygon points="264,236 406,214 438,244 294,270" fill="#223338"/>
      <polygon points="268,234 402,214 430,240 294,262" fill="#394d50"/>
      ${kbKeys.join('')}
    </g>

    <!-- Coffee Cup with Straw + Animated Rising Pixel Steam -->
    <g shape-rendering="crispEdges">
      <!-- Iced/warm desk cup behind monitor-left -->
      <polygon points="528,158 552,158 548,200 532,200" fill="#a8bcb3"/>
      <rect x="526" y="154" width="28" height="6" fill="#d9e4dc"/>
      <polygon points="540,136 544,136 542,156 538,156" fill="#6ad4c8"/>
      <rect x="531" y="170" width="18" height="14" fill="#4f6c68"/>
      <!-- Rising pixel steam wisps -->
      <g class="cr-steam-1">
        <rect x="536" y="140" width="4" height="4" fill="#c8f5ec"/>
        <rect x="540" y="132" width="4" height="6" fill="#c8f5ec"/>
        <rect x="536" y="124" width="4" height="4" fill="#9de0d6"/>
      </g>
      <g class="cr-steam-2">
        <rect x="544" y="142" width="4" height="4" fill="#c8f5ec"/>
        <rect x="540" y="134" width="4" height="6" fill="#c8f5ec"/>
        <rect x="544" y="126" width="4" height="4" fill="#9de0d6"/>
      </g>
    </g>

    <!-- Retro Beige-Olive PC Tower (Right Side of Desk) -->
    <g shape-rendering="crispEdges">
      <!-- Top face -->
      <polygon points="694,116 774,104 824,124 744,138" fill="#69756d"/>
      <!-- Left shadow side -->
      <polygon points="694,116 744,138 744,296 694,274" fill="#2b383a"/>
      <!-- Front face -->
      <polygon points="744,138 824,124 824,282 744,296" fill="#4f5d59"/>
      <!-- Drive bays & floppy slots -->
      <polygon points="754,150 814,140 814,156 754,166" fill="#2c3a3b"/>
      <polygon points="760,156 808,148 808,152 760,160" fill="#131e21"/>
      <polygon points="754,174 814,164 814,180 754,190" fill="#2c3a3b"/>
      <polygon points="760,180 808,172 808,176 760,184" fill="#131e21"/>
      <polygon points="754,198 814,188 814,202 754,212" fill="#374647"/>
      <!-- Front cooling louver vents -->
      <polygon points="756,232 812,222 812,227 756,237" fill="#233032"/>
      <polygon points="756,242 812,232 812,237 756,247" fill="#233032"/>
      <polygon points="756,252 812,242 812,247 756,257" fill="#233032"/>
      <polygon points="756,262 812,252 812,257 756,267" fill="#233032"/>
      <!-- Power button + animated green power LED & flickering amber HDD LED -->
      <rect x="758" y="216" width="12" height="10" fill="#7c8a82"/>
      <rect class="cr-led-green" x="778" y="215" width="6" height="6" fill="#46f78b"/>
      <rect class="cr-led-amber" x="790" y="213" width="6" height="6" fill="#ffad33"/>
    </g>

    <!-- Retro Angled CRT Monitor (Glowing Electric Blue Screen!) -->
    <g shape-rendering="crispEdges">
      <!-- Monitor swivel pedestal -->
      <polygon points="586,282 652,292 678,314 606,326 574,306" fill="#25353a"/>
      <polygon points="602,262 642,270 642,302 602,296" fill="#1a262b"/>
      <!-- Monitor deep rear CRT shell -->
      <polygon points="552,130 618,118 694,158 694,264 666,286 552,252" fill="#3a4c4e"/>
      <polygon points="552,130 618,118 694,158 666,174" fill="#586c6b"/>
      <!-- Monitor front bezel -->
      <polygon points="548,136 670,174 670,294 548,252" fill="#1b2930"/>
      <polygon points="554,142 664,178 664,288 554,248" fill="#121d24"/>
      <!-- Power indicator on bezel -->
      <rect class="cr-led-green" x="648" y="276" width="6" height="4" fill="#3bf592"/>
    </g>

    <!-- Skewed Glowing CRT Screen Content (Pure CSS Scrolling Code + Blinking Cursor) -->
    <g transform="translate(560, 150) matrix(0.76, 0.255, 0, 0.96, 0, 0)">
      <g clip-path="url(#crScreenClip)">
        <rect x="0" y="0" width="128" height="106" fill="url(#crCrtScreenGrad)"/>
        <!-- Subtle scanlines -->
        <g fill="#0c2f8a" fill-opacity="0.22" shape-rendering="crispEdges">
          <rect x="0" y="8" width="128" height="2"/>
          <rect x="0" y="20" width="128" height="2"/>
          <rect x="0" y="32" width="128" height="2"/>
          <rect x="0" y="44" width="128" height="2"/>
          <rect x="0" y="56" width="128" height="2"/>
          <rect x="0" y="68" width="128" height="2"/>
          <rect x="0" y="80" width="128" height="2"/>
          <rect x="0" y="92" width="128" height="2"/>
        </g>
        <!-- Top tiny status header -->
        <rect x="0" y="0" width="128" height="11" fill="#0d3599"/>
        <text x="6" y="8.5" font-family="'JetBrains Mono',monospace" font-size="6.8" font-weight="700" fill="#9eeeff">${escapeXml(
          safeStatus.slice(0, 22)
        )}</text>
        <!-- Animated scrolling code block -->
        <g class="cr-code-stream" shape-rendering="crispEdges">
          ${codeLinesSvg}
          <g transform="translate(0, 100)">
            ${codeLinesSvg}
          </g>
        </g>
        <!-- Blinking terminal cursor -->
        <rect class="cr-cursor" x="72" y="92" width="7" height="8" fill="#ffffff"/>
      </g>
    </g>

    <!-- Red Soda Can & Mouse Pad on Right Desk -->
    <g shape-rendering="crispEdges">
      <!-- Soda can shadow -->
      <ellipse cx="708" cy="316" rx="16" ry="7" fill="#0e1920" fill-opacity="0.65"/>
      <!-- Can body -->
      <rect x="692" y="268" width="24" height="44" fill="#c9312a"/>
      <rect x="692" y="268" width="8" height="44" fill="#e54b3c"/>
      <rect x="708" y="268" width="8" height="44" fill="#821c19"/>
      <!-- Blue monitor reflection on left rim of can -->
      <rect x="692" y="272" width="3" height="36" fill="#73beff" fill-opacity="0.55"/>
      <!-- White diagonal brand stripe -->
      <polygon points="692,284 716,278 716,286 692,292" fill="#efe6d5"/>
      <!-- Silver top rim -->
      <rect x="694" y="264" width="20" height="5" fill="#d4ddd8"/>
      <rect x="698" y="266" width="8" height="2" fill="#5e6d6c"/>

      <!-- Mouse pad & ergonomic mouse -->
      <polygon points="598,322 666,312 698,334 628,348" fill="#182a3b"/>
      <polygon points="628,322 652,318 660,328 636,334" fill="#2d445c"/>
      <rect x="634" y="320" width="12" height="4" fill="#5ca8ff"/>

      <!-- Small desktop coaster / notepad near right front -->
      <polygon points="732,306 762,296 782,308 752,320" fill="#2a3d42"/>
      <polygon points="738,306 760,299 774,307 752,315" fill="#708784"/>
    </g>

    <!-- The Coder Character (Red Hoodie, Swivel Chair, Back-3/4 View) -->
    <g shape-rendering="crispEdges">
      <!-- Left typing arm (behind torso) -->
      <g class="cr-arm-left">
        <polygon points="396,262 442,248 458,282 408,298" fill="#9c221f"/>
        <polygon points="396,262 430,252 438,264 404,274" fill="#d13c30"/>
        <polygon points="380,274 404,264 410,282 384,290" fill="#d6a58e"/>
      </g>

      <!-- Torso / Crimson Red Hoodie Jacket with Dark Charcoal Shadow Folds -->
      <polygon points="406,258 478,244 542,272 526,396 420,404 388,324" fill="#8f1e1c"/>
      <!-- Warm lit right back fold -->
      <polygon points="468,248 536,272 520,384 458,368" fill="#c7342a"/>
      <!-- Deep charcoal-crimson shadow folds on left & lower waist -->
      <polygon points="392,306 446,324 458,396 414,404" fill="#4f1215"/>
      <polygon points="446,352 520,362 514,398 442,394" fill="#3a1014"/>
      <!-- Hoodie hood draped across upper back -->
      <polygon points="436,244 512,238 524,274 472,292 426,272" fill="#701819"/>
      <polygon points="446,248 506,244 514,266 472,280" fill="#b32a24"/>
      <!-- Dark central seam fold -->
      <polygon points="458,284 474,282 468,354 450,352" fill="#521417"/>
      <!-- Blue monitor rim light along right shoulder & sleeve -->
      <polygon points="518,266 544,274 538,314 518,304" fill="#4fa3ff" fill-opacity="0.82"/>

      <!-- Right Arm Reaching Toward Mouse (Animated Subtle Movement) -->
      <g class="cr-arm-right">
        <polygon points="518,274 576,294 600,312 586,328 514,314" fill="#bf3128"/>
        <polygon points="522,276 578,294 590,305 520,288" fill="#64b5ff"/>
        <polygon points="514,302 586,316 582,328 512,316" fill="#6b1819"/>
        <!-- Dark sleeve cuff -->
        <polygon points="576,296 592,302 588,324 572,320" fill="#232c34"/>
        <!-- Right hand on desk/mouse -->
        <polygon points="588,304 614,308 618,324 592,326" fill="#d9aa94"/>
        <polygon points="592,304 614,308 614,314 592,310" fill="#9bd2ff"/>
      </g>

      <!-- Head & Headphones (Subtle Lo-Fi Beat Bob) -->
      <g class="cr-head">
        <!-- Neck & collar -->
        <rect x="466" y="232" width="26" height="18" fill="#232c33"/>
        <!-- Hair / Head volume -->
        <polygon points="458,184 504,178 528,200 526,238 492,250 456,236" fill="#172028"/>
        <polygon points="464,186 502,182 520,200 508,220 468,214" fill="#27343f"/>
        <!-- Blue CRT rim light along right side of head -->
        <polygon points="514,194 528,202 526,236 514,238" fill="#499dff"/>
        <!-- Over-ear Studio Headphones -->
        <polygon points="456,196 470,180 506,178 518,194 510,198 502,186 474,188 464,200" fill="#327db8"/>
        <rect x="454" y="200" width="14" height="24" fill="#233747"/>
        <rect x="456" y="204" width="6" height="16" fill="#4ca4e8"/>
        <rect x="514" y="204" width="12" height="22" fill="#233747"/>
        <rect x="518" y="208" width="6" height="14" fill="#6cc0ff"/>
      </g>

      <!-- High-Back Ergonomic Swivel Office Chair (Hugging Coder Seamlessly) -->
      <!-- Chair backrest -->
      <polygon points="298,312 390,288 456,356 456,506 372,534 298,456" fill="#162026"/>
      <polygon points="306,316 386,296 446,358 446,496 374,520 306,450" fill="#212e36"/>
      <!-- Chair ergonomic ribs -->
      <polygon points="318,346 394,326 432,366 356,388" fill="#2c3d46"/>
      <polygon points="318,392 394,372 432,412 356,434" fill="#283841"/>
      <polygon points="318,438 394,418 432,458 356,480" fill="#23323a"/>
      <!-- Chair top leather cushion highlight from window -->
      <polygon points="298,312 390,288 394,296 306,320" fill="#4c666d"/>
      <!-- Right armrest -->
      <polygon points="460,384 522,362 540,374 478,400" fill="#31414a"/>
      <polygon points="478,400 540,374 540,450 520,460 520,396 478,414" fill="#182228"/>
      <!-- Left armrest -->
      <polygon points="282,386 326,372 340,386 296,402" fill="#31414a"/>
      <!-- Chair base & cylinder -->
      <rect x="430" y="474" width="24" height="66" fill="#10181d"/>
      <polygon points="376,514 514,494 532,520 376,540" fill="#1a252c"/>
    </g>

    <!-- Atmospheric Electric Blue Monitor Spill Overlay -->
    <circle class="cr-crt-glow" cx="614" cy="242" r="235" fill="url(#crMonitorSpill)"/>

    <!-- Subtle Pixel-Art Corner Signature & Vignette -->
    <rect x="0" y="0" width="960" height="540" fill="url(#crVignette)"/>
    <text x="18" y="524" font-family="'JetBrains Mono',monospace" font-size="11" font-weight="600" fill="#779698" fill-opacity="0.72" letter-spacing="1.4">${escapeXml(
      safeName.toUpperCase()
    )} · LIVE CODING ROOM</text>
  </g>

  <rect x="0.75" y="0.75" width="958.5" height="538.5" rx="13.25" stroke="#22353d" stroke-width="1.5"/>
</svg>`;
}
