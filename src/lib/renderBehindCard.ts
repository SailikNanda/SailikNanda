import sailikCalendar from './sailikCalendar.json';
import { escapeXml } from './renderCollectorCard';

export interface BehindCardConfig {
  kickerTitle: string;
  daysOnSetLabel: string;
  daysOnSet: number;
  longestShootLabel: string;
  longestShoot: number;
  scenesLabel: string;
  scenesThisYear: number;
  weeks: number[][];
  animated?: boolean;
}

export const BEHIND_GOLD_COLORS = [
  '#1d1911',
  '#46381a',
  '#765c23',
  '#b38c36',
  '#f5d87e',
] as const;

export function computeBehindStats(weeks: number[][]): {
  total: number;
  longestStreak: number;
  maxDay: number;
} {
  let total = 0;
  let longestStreak = 0;
  let currentRun = 0;
  let maxDay = 0;

  for (const week of weeks) {
    for (const raw of week) {
      const count = Number.isFinite(raw) ? Math.max(0, Math.round(raw)) : 0;
      total += count;
      if (count > maxDay) maxDay = count;
      if (count > 0) {
        currentRun += 1;
        if (currentRun > longestStreak) longestStreak = currentRun;
      } else {
        currentRun = 0;
      }
    }
  }

  return { total, longestStreak, maxDay };
}

export function getBehindLevel(count: number, maxDay: number): 0 | 1 | 2 | 3 | 4 {
  const safe = Math.max(0, Math.round(count));
  if (safe <= 0) return 0;
  const denom = Math.max(maxDay, 12);
  const ratio = safe / denom;
  if (ratio >= 0.5) return 4;
  if (ratio >= 0.25) return 3;
  if (ratio >= 0.08) return 2;
  return 1;
}

const INITIAL_STATS = computeBehindStats(sailikCalendar.weeks);

export const DEFAULT_BEHIND_CONFIG: BehindCardConfig = {
  kickerTitle: 'BEHIND THE SCENES · 26 WEEKS',
  daysOnSetLabel: 'DAYS ON SET',
  daysOnSet: 3,
  longestShootLabel: 'LONGEST SHOOT',
  longestShoot: INITIAL_STATS.longestStreak,
  scenesLabel: 'SCENES THIS YEAR',
  scenesThisYear: INITIAL_STATS.total,
  weeks: sailikCalendar.weeks,
  animated: true,
};

export function renderBehindCardSvg(config: BehindCardConfig): string {
  const allWeeks = config.weeks.length > 0 ? config.weeks : DEFAULT_BEHIND_CONFIG.weeks;
  const last26 = allWeeks.slice(-26);
  const stats = computeBehindStats(allWeeks);
  const isAnimated = config.animated !== false;

  const gridStartX = 38;
  const gridStartY = 86;
  const pitch = 17.6;
  const cellSize = 14;
  const cellRx = 3;

  const cells: string[] = [];
  const colCount = last26.length;

  for (let w = 0; w < colCount; w += 1) {
    const col = last26[w] ?? [];
    for (let d = 0; d < 7; d += 1) {
      const count = Math.max(0, Math.round(col[d] ?? 0));
      const level = getBehindLevel(count, stats.maxDay);
      // Pic #4 renders rows bottom-to-top (row = 6 - d)
      const row = 6 - d;
      const x = gridStartX + w * pitch;
      const y = gridStartY + row * pitch;
      const fill = BEHIND_GOLD_COLORS[level];

      if (level === 0) {
        cells.push(
          `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${fill}" fill-opacity="0.9"/>`
        );
      } else {
        const delayMs = Math.round(80 + (w / Math.max(1, colCount - 1)) * 780 + row * 22);
        const cx = (x + cellSize / 2).toFixed(1);
        const cy = (y + cellSize / 2).toFixed(1);
        const glowAttr = level === 4 ? ' filter="url(#goldPeakGlow)"' : '';
        if (isAnimated) {
          cells.push(
            `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${BEHIND_GOLD_COLORS[0]}" fill-opacity="0.9"/>`,
            `<rect class="bts-cell" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${fill}"${glowAttr} style="transform-origin:${cx}px ${cy}px;animation-delay:${delayMs}ms"/>`
          );
        } else {
          cells.push(
            `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${fill}"${glowAttr}/>`
          );
        }
      }
    }
  }

  const daysText = `${Math.max(0, Math.round(config.daysOnSet))} ${
    Math.round(config.daysOnSet) === 1 ? 'day' : 'days'
  }`;
  const longestText = `${Math.max(0, Math.round(config.longestShoot))} ${
    Math.round(config.longestShoot) === 1 ? 'day' : 'days'
  }`;
  const scenesText = Math.max(0, Math.round(config.scenesThisYear)).toLocaleString('en-US');

  const animationStyle = isAnimated
    ? `<style>
    .bts-cell {
      transform-box: view-box;
      animation: goldReveal 5800ms linear infinite both;
      transition: filter 160ms ease;
    }
    .bts-cell:hover {
      filter: brightness(1.24);
    }
    @keyframes goldReveal {
      0% {
        transform: scale(0.28);
        opacity: 0;
        animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
      }
      12% {
        transform: scale(1);
        opacity: 1;
      }
      62% {
        transform: scale(1);
        opacity: 1;
        animation-timing-function: cubic-bezier(0.55, 0, 0.85, 0.35);
      }
      76% {
        transform: scale(0.28);
        opacity: 0;
      }
      100% {
        transform: scale(0.28);
        opacity: 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .bts-cell {
        animation: none !important;
        transform: none !important;
        opacity: 1 !important;
      }
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="276" viewBox="0 0 960 276" fill="none" role="img" aria-label="${escapeXml(config.kickerTitle)} — ${escapeXml(daysText)} on set, ${escapeXml(longestText)} longest shoot, ${escapeXml(scenesText)} scenes this year">
  ${animationStyle}
  <defs>
    <linearGradient id="btsBg" x1="0" y1="0" x2="960" y2="276" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#201809"/>
      <stop offset="44%" stop-color="#130f07"/>
      <stop offset="100%" stop-color="#080705"/>
    </linearGradient>

    <radialGradient id="btsWarmSpotlight" cx="270" cy="14" r="460" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4d3710" stop-opacity="0.46"/>
      <stop offset="48%" stop-color="#2c1f09" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#080705" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="btsBorder" x1="0" y1="0" x2="960" y2="276" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#3c2f18"/>
      <stop offset="55%" stop-color="#282012"/>
      <stop offset="100%" stop-color="#1c170e"/>
    </linearGradient>

    <filter id="goldPeakGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="0" stdDeviation="2.1" flood-color="#f5d061" flood-opacity="0.58"/>
    </filter>

    <clipPath id="btsOuterClip">
      <rect x="0" y="0" width="960" height="276" rx="22"/>
    </clipPath>
  </defs>

  <g clip-path="url(#btsOuterClip)">
    <rect x="0" y="0" width="960" height="276" rx="22" fill="url(#btsBg)"/>
    <rect x="0" y="0" width="960" height="276" rx="22" fill="url(#btsWarmSpotlight)"/>

    <g font-family="'Plus Jakarta Sans','DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
      <!-- Top Cinema Kicker -->
      <text x="38" y="54" font-size="12.5" font-weight="500" fill="#c2a978" letter-spacing="3.5">${escapeXml(config.kickerTitle)}</text>

      <!-- Right Cinema Telemetry Column -->
      <text x="582" y="96" font-size="12" font-weight="500" fill="#a3916e" letter-spacing="1.2">${escapeXml(config.daysOnSetLabel)}</text>
      <text x="582" y="122" font-size="23" font-weight="500" fill="#f3ecdc" letter-spacing="-0.3">${escapeXml(daysText)}</text>

      <text x="582" y="153" font-size="12" font-weight="500" fill="#a3916e" letter-spacing="1.2">${escapeXml(config.longestShootLabel)}</text>
      <text x="582" y="179" font-size="23" font-weight="500" fill="#f3ecdc" letter-spacing="-0.3">${escapeXml(longestText)}</text>

      <text x="582" y="210" font-size="12" font-weight="500" fill="#a3916e" letter-spacing="1.2">${escapeXml(config.scenesLabel)}</text>
      <text x="582" y="236" font-size="23" font-weight="500" fill="#f3ecdc" letter-spacing="-0.3">${escapeXml(scenesText)}</text>
    </g>

    <!-- 26 x 7 Warm Gold Contribution Matrix -->
    <g>
      ${cells.join('')}
    </g>
  </g>

  <rect x="0.75" y="0.75" width="958.5" height="274.5" rx="21.25" stroke="url(#btsBorder)" stroke-width="1.25"/>
</svg>`;
}
