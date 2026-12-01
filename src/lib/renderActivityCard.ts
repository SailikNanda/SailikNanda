import sailikCalendar from './sailikCalendar.json';
import { escapeXml } from './renderCollectorCard';

export interface ActivityCardConfig {
  title: string;
  subtitleSuffix: string;
  lessLabel: string;
  moreLabel: string;
  footerLabel: string;
  weeks: number[][];
  animated?: boolean;
}

export const DEFAULT_ACTIVITY_CONFIG: ActivityCardConfig = {
  title: 'Contribution Activity',
  subtitleSuffix: 'contributions in the last year',
  lessLabel: 'Less',
  moreLabel: 'More',
  footerLabel: 'github.com/SailikNanda',
  weeks: sailikCalendar.weeks,
  animated: true,
};

export const ACTIVITY_LEVEL_COLORS = [
  '#101c2d',
  '#144a6b',
  '#17709e',
  '#1f9fd9',
  '#2ad0ff',
] as const;

export function computeActivityStats(weeks: number[][]): {
  total: number;
  activeDays: number;
  maxDay: number;
} {
  let total = 0;
  let activeDays = 0;
  let maxDay = 0;
  for (const week of weeks) {
    for (const raw of week) {
      const count = Number.isFinite(raw) ? Math.max(0, Math.round(raw)) : 0;
      total += count;
      if (count > 0) activeDays += 1;
      if (count > maxDay) maxDay = count;
    }
  }
  return { total, activeDays, maxDay };
}

export function getActivityLevel(count: number, maxDay: number): 0 | 1 | 2 | 3 | 4 {
  const safe = Math.max(0, Math.round(count));
  if (safe <= 0) return 0;
  const denom = Math.max(maxDay, 12);
  const ratio = safe / denom;
  if (ratio >= 0.5) return 4;
  if (ratio >= 0.25) return 3;
  if (ratio >= 0.08) return 2;
  return 1;
}

export function renderActivityCardSvg(config: ActivityCardConfig): string {
  const weeks = config.weeks.length > 0 ? config.weeks : DEFAULT_ACTIVITY_CONFIG.weeks;
  const stats = computeActivityStats(weeks);
  const isAnimated = config.animated !== false;

  const weekCount = Math.min(53, weeks.length);
  const firstActiveWeek = Math.max(
    0,
    weeks.findIndex((week) => week.some((count) => count > 0))
  );
  const activeSpan = Math.max(1, weekCount - 1 - firstActiveWeek);

  const gridStartX = 52;
  const gridStartY = 117;
  const pitch = 15.7;
  const cellSize = 12.2;
  const cellRx = 2.6;

  const cells: string[] = [];

  for (let w = 0; w < weekCount; w += 1) {
    const col = weeks[w] ?? [];
    for (let d = 0; d < 7; d += 1) {
      const count = Math.max(0, Math.round(col[d] ?? 0));
      const level = getActivityLevel(count, stats.maxDay);
      const x = gridStartX + w * pitch;
      const y = gridStartY + d * pitch;
      const fill = ACTIVITY_LEVEL_COLORS[level];

      if (level === 0) {
        cells.push(
          `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${fill}" fill-opacity="0.82"/>`
        );
      } else {
        const waveProgress = Math.max(0, w - firstActiveWeek) / activeSpan;
        const delayMs = Math.round(90 + waveProgress * 820 + d * 24);
        const cx = (x + cellSize / 2).toFixed(1);
        const cy = (y + cellSize / 2).toFixed(1);
        const glowAttr = level === 4 ? ' filter="url(#peakCellGlow)"' : '';
        if (isAnimated) {
          cells.push(
            `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${ACTIVITY_LEVEL_COLORS[0]}" fill-opacity="0.82"/>`,
            `<rect class="act-cell" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${fill}"${glowAttr} style="transform-origin:${cx}px ${cy}px;animation-delay:${delayMs}ms"/>`
          );
        } else {
          cells.push(
            `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" rx="${cellRx}" fill="${fill}"${glowAttr}/>`
          );
        }
      }
    }
  }

  // Top-right Less / More legend
  const legendStartX = 740;
  const legendY = 72;
  const legendPitch = 17;
  const legendSquares = ACTIVITY_LEVEL_COLORS.map((color, idx) => {
    const lx = legendStartX + idx * legendPitch;
    const opacityAttr = idx === 0 ? ' fill-opacity="0.88"' : '';
    return `<rect x="${lx}" y="${legendY}" width="13" height="13" rx="3" fill="${color}"${opacityAttr}/>`;
  }).join('');

  const animationStyle = isAnimated
    ? `<style>
    .act-cell {
      transform-box: view-box;
      animation: cellPop 5800ms linear infinite both;
      transition: filter 160ms ease;
    }
    .act-cell:hover {
      filter: brightness(1.28);
    }
    @keyframes cellPop {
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
      .act-cell {
        animation: none !important;
        transform: none !important;
        opacity: 1 !important;
      }
    }
  </style>`
    : '';

  const subtitleText = `${stats.total.toLocaleString('en-US')} ${config.subtitleSuffix.trim()}`.trim();
  const footerLine = config.footerLabel.trim();

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="274" viewBox="0 0 960 274" fill="none" role="img" aria-label="${escapeXml(config.title)} — ${escapeXml(subtitleText)}">
  ${animationStyle}
  <defs>
    <linearGradient id="actOuterBg" x1="0" y1="0" x2="960" y2="274" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#08131f"/>
      <stop offset="46%" stop-color="#060a14"/>
      <stop offset="100%" stop-color="#0b091c"/>
    </linearGradient>

    <radialGradient id="actTopCyanGlow" cx="185" cy="18" r="265" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1cb0cc" stop-opacity="0.58"/>
      <stop offset="42%" stop-color="#116984" stop-opacity="0.32"/>
      <stop offset="78%" stop-color="#0a2940" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#060a14" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="actRightVioletGlow" cx="945" cy="240" r="245" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6b2b94" stop-opacity="0.52"/>
      <stop offset="45%" stop-color="#3c1b66" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#0b091c" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="actOuterStroke" x1="0" y1="0" x2="960" y2="274" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#228eab" stop-opacity="0.78"/>
      <stop offset="35%" stop-color="#1d5678" stop-opacity="0.65"/>
      <stop offset="72%" stop-color="#2c355c" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#63358f" stop-opacity="0.82"/>
    </linearGradient>

    <linearGradient id="actInnerBg" x1="30" y1="28" x2="930" y2="240" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0b1a29" stop-opacity="0.74"/>
      <stop offset="38%" stop-color="#070d18" stop-opacity="0.84"/>
      <stop offset="100%" stop-color="#0b0d1b" stop-opacity="0.78"/>
    </linearGradient>

    <linearGradient id="actInnerStroke" x1="30" y1="28" x2="930" y2="240" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#267c9c" stop-opacity="0.78"/>
      <stop offset="50%" stop-color="#1f4663" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#483a70" stop-opacity="0.75"/>
    </linearGradient>

    <linearGradient id="actTitleGrad" x1="52" y1="44" x2="340" y2="82" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#45d0ff"/>
      <stop offset="100%" stop-color="#2eb8f2"/>
    </linearGradient>

    <filter id="peakCellGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#2ad0ff" flood-opacity="0.65"/>
    </filter>

    <clipPath id="actOuterClip">
      <rect x="0" y="0" width="960" height="274" rx="26"/>
    </clipPath>
  </defs>

  <!-- Outer Ambient Aurora Frame -->
  <g clip-path="url(#actOuterClip)">
    <rect x="0" y="0" width="960" height="274" rx="26" fill="url(#actOuterBg)"/>
    <rect x="0" y="0" width="960" height="274" rx="26" fill="url(#actTopCyanGlow)"/>
    <rect x="0" y="0" width="960" height="274" rx="26" fill="url(#actRightVioletGlow)"/>

    <!-- Inner Frosted Panel -->
    <rect x="30" y="28" width="900" height="212" rx="22" fill="url(#actInnerBg)" stroke="url(#actInnerStroke)" stroke-width="1.25"/>

    <!-- Header & Legend -->
    <g font-family="'Plus Jakarta Sans','DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
      <text x="52" y="72" font-size="29" font-weight="500" fill="url(#actTitleGrad)" letter-spacing="-0.45">${escapeXml(config.title)}</text>
      <text x="54" y="99" font-size="15.5" font-weight="400" fill="#a2b6cc" letter-spacing="-0.15">${escapeXml(subtitleText)}</text>

      <text x="730" y="83" text-anchor="end" font-size="13" font-weight="400" fill="#95abc2">${escapeXml(config.lessLabel)}</text>
      ${legendSquares}
      <text x="835" y="83" text-anchor="start" font-size="13" font-weight="400" fill="#95abc2">${escapeXml(config.moreLabel)}</text>

      ${footerLine ? `<text x="916" y="261" text-anchor="end" font-size="11.5" font-weight="400" fill="#737294" letter-spacing="0.15">${escapeXml(footerLine)}</text>` : ''}
    </g>

    <!-- 53 x 7 Live Contribution Heatmap Grid -->
    <g>
      ${cells.join('')}
    </g>
  </g>

  <!-- Crisp Outer Gradient Rim -->
  <rect x="0.75" y="0.75" width="958.5" height="272.5" rx="25.25" stroke="url(#actOuterStroke)" stroke-width="1.5"/>
</svg>`;
}
