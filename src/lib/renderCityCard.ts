import calendarData from './sailikCalendar.json';
import { escapeXml } from './renderCollectorCard';

export interface CityCardConfig {
  handle: string;
  title: string;
  subtitle: string;
  attribution: string;
  footerLabel: string;
  weeks: number[][];
  maxTowerHeight: number;
  animated?: boolean;
}

export interface CityStats {
  total: number;
  activeDays: number;
  busiestDay: number;
}

export const DEFAULT_CITY_CONFIG: CityCardConfig = {
  handle: '@sailiknanda',
  title: 'CONTRIBUTION CITY',
  subtitle: 'contributions in the last year',
  attribution: '3D view: github-profile-3d-contrib (MIT)',
  footerLabel: 'github.com/SailikNanda',
  weeks: calendarData.weeks,
  maxTowerHeight: 158,
  animated: true,
};

export function formatCompactContributions(total: number): string {
  const safe = Number.isFinite(total) ? Math.max(0, Math.round(total)) : 0;
  if (safe >= 1000000) {
    return `${(safe / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (safe >= 1000) {
    return `${(safe / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return safe.toLocaleString('en-US');
}

export function computeCityStats(weeks: number[][]): CityStats {
  let total = 0;
  let activeDays = 0;
  let busiestDay = 0;

  for (const week of weeks) {
    for (const rawCount of week) {
      const count = Number.isFinite(rawCount) ? Math.max(0, Math.round(rawCount)) : 0;
      total += count;
      if (count > 0) activeDays += 1;
      if (count > busiestDay) busiestDay = count;
    }
  }

  return { total, activeDays, busiestDay };
}

interface TowerPalette {
  top: string;
  right: string;
  left: string;
}

export function getTowerPalette(count: number, busiestDay: number): TowerPalette {
  if (count <= 0) {
    return {
      top: '#1d6c6d',
      right: '#175a5c',
      left: '#124a4c',
    };
  }

  const ratio = count / Math.max(busiestDay, 20);
  if (ratio >= 0.42 || count >= 55) {
    return {
      top: '#c9faf2',
      right: '#97e3d8',
      left: '#5ebfb3',
    };
  }
  if (ratio >= 0.16 || count >= 22) {
    return {
      top: '#8beae0',
      right: '#67d1c4',
      left: '#3ea89c',
    };
  }
  if (ratio >= 0.05 || count >= 7) {
    return {
      top: '#5ad9c7',
      right: '#3fbcae',
      left: '#269186',
    };
  }
  return {
    top: '#3ec2b2',
    right: '#2da597',
    left: '#1c7c73',
  };
}

function fmtPoints(pts: Array<[number, number]>): string {
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

export function renderCityCardSvg(config: CityCardConfig): string {
  const weeks = config.weeks.length > 0 ? config.weeks : DEFAULT_CITY_CONFIG.weeks;
  const stats = computeCityStats(weeks);
  const compactTotal = formatCompactContributions(stats.total);
  const isAnimated = config.animated !== false;

  const normalizedHandle = config.handle.startsWith('@')
    ? config.handle
    : `@${config.handle}`;

  const weekCount = weeks.length;
  const firstActiveWeek = Math.max(
    0,
    weeks.findIndex((week) => week.some((count) => count > 0))
  );
  const activeSpan = Math.max(1, weekCount - 1 - firstActiveWeek);

  // Isometric grid basis (30 deg): week axis goes down-right, day axis goes down-left
  const ux = 9.45;
  const uy = 5.45;
  const vx = -9.45;
  const vy = 5.45;
  const originX = 358;
  const originY = 66;
  const maxHeight = Math.max(60, Math.min(200, config.maxTowerHeight));
  const denom = Math.pow(Math.max(stats.busiestDay, 20), 0.84);

  const cells: string[] = [];
  const clipDefs: string[] = [];
  const emptyPalette = getTowerPalette(0, stats.busiestDay);

  // Strict back-to-front painter's order (increasing week, then increasing day)
  for (let w = 0; w < weekCount; w += 1) {
    const week = weeks[w] ?? [];
    for (let d = 0; d < 7; d += 1) {
      const count = Math.max(0, Math.round(week[d] ?? 0));
      const tx = originX + w * ux + d * vx;
      const ty = originY + w * uy + d * vy;
      const rx = tx + ux;
      const ry = ty + uy;
      const bx = tx + ux + vx;
      const by = ty + uy + vy;
      const lx = tx + vx;
      const ly = ty + vy;

      const slab = 3.5;
      // Always render the isometric ground tile so empty floor stays solid beneath every cell
      cells.push(
        `<polygon points="${fmtPoints([
          [tx, ty],
          [rx, ry],
          [bx, by],
          [lx, ly],
        ])}" fill="${emptyPalette.top}" stroke="#0b3d3f" stroke-width="0.6" stroke-linejoin="round"/>`,
        `<polygon points="${fmtPoints([
          [lx, ly],
          [bx, by],
          [bx, by + slab],
          [lx, ly + slab],
        ])}" fill="${emptyPalette.left}" stroke="#0b3d3f" stroke-width="0.5" stroke-linejoin="round"/>`,
        `<polygon points="${fmtPoints([
          [bx, by],
          [rx, ry],
          [rx, ry + slab],
          [bx, by + slab],
        ])}" fill="${emptyPalette.right}" stroke="#0b3d3f" stroke-width="0.5" stroke-linejoin="round"/>`
      );

      if (count > 0) {
        const palette = getTowerPalette(count, stats.busiestDay);
        const h = 7 + (Math.pow(count, 0.84) / denom) * maxHeight;
        const baseDrop = 3.5;
        const waveProgress = Math.max(0, w - firstActiveWeek) / activeSpan;
        const delayMs = Math.round(80 + waveProgress * 960 + d * 24);

        const towerPolys = [
          `<polygon points="${fmtPoints([
            [lx, ly - h],
            [bx, by - h],
            [bx, by + baseDrop],
            [lx, ly + baseDrop],
          ])}" fill="${palette.left}" stroke="#0e484a" stroke-width="0.45" stroke-linejoin="round"/>`,
          `<polygon points="${fmtPoints([
            [bx, by - h],
            [rx, ry - h],
            [rx, ry + baseDrop],
            [bx, by + baseDrop],
          ])}" fill="${palette.right}" stroke="#0e484a" stroke-width="0.45" stroke-linejoin="round"/>`,
          `<polygon points="${fmtPoints([
            [tx, ty - h],
            [rx, ry - h],
            [bx, by - h],
            [lx, ly - h],
          ])}" fill="${palette.top}" stroke="#0e484a" stroke-width="0.45" stroke-linejoin="round"/>`,
        ].join('');

        if (isAnimated) {
          const clipId = `bc-${w}-${d}`;
          clipDefs.push(
            `<clipPath id="${clipId}"><polygon points="${fmtPoints([
              [lx - 0.8, ty - h - 8],
              [rx + 0.8, ty - h - 8],
              [rx + 0.8, ry + baseDrop + 0.6],
              [bx, by + baseDrop + 0.6],
              [lx - 0.8, ly + baseDrop + 0.6],
            ])}"/></clipPath>`
          );
          cells.push(
            `<g clip-path="url(#${clipId})"><g class="city-bldg" style="--rise-y:${h.toFixed(1)}px;animation-delay:${delayMs}ms">${towerPolys}</g></g>`
          );
        } else {
          cells.push(`<g>${towerPolys}</g>`);
        }
      }
    }
  }

  const animationStyle = isAnimated
    ? `<style>
    .city-bldg {
      animation: cityRise 6400ms linear infinite both;
    }
    @keyframes cityRise {
      0% {
        transform: translateY(var(--rise-y));
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      }
      16% {
        transform: translateY(0px);
      }
      62% {
        transform: translateY(0px);
        animation-timing-function: cubic-bezier(0.55, 0, 0.85, 0.35);
      }
      78% {
        transform: translateY(var(--rise-y));
      }
      100% {
        transform: translateY(var(--rise-y));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .city-bldg {
        animation: none !important;
        transform: none !important;
      }
    }
  </style>`
    : '';

  const attributionSvg = config.attribution.trim()
    ? `<text x="36" y="440" font-size="11.5" font-weight="400" fill="#5da69d" letter-spacing="0.1">${escapeXml(config.attribution.trim())}</text>`
    : '';
  const footerSvg = config.footerLabel.trim()
    ? `<text x="924" y="442" text-anchor="end" font-size="11.5" font-weight="400" fill="#6ab4aa" letter-spacing="0.15">${escapeXml(config.footerLabel.trim())}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="464" viewBox="0 0 960 464" fill="none" role="img" aria-label="${escapeXml(normalizedHandle)} Contribution City — ${stats.total.toLocaleString('en-US')} contributions in the last year">
  ${animationStyle}
  <defs>
    <linearGradient id="cityCardBg" x1="0" y1="0" x2="960" y2="464" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#093638"/>
      <stop offset="52%" stop-color="#0e4b4c"/>
      <stop offset="100%" stop-color="#145a59"/>
    </linearGradient>
    <radialGradient id="cityGlow" cx="720" cy="240" r="360" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#3cd8c4" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="#0e4b4c" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="cityOuterClip">
      <rect x="0" y="0" width="960" height="464" rx="24"/>
    </clipPath>
    ${clipDefs.join('\n    ')}
  </defs>

  <g clip-path="url(#cityOuterClip)">
    <rect x="0" y="0" width="960" height="464" rx="24" fill="url(#cityCardBg)"/>
    <rect x="0" y="0" width="960" height="464" rx="24" fill="url(#cityGlow)"/>

    <!-- Left Telemetry Header -->
    <g font-family="'Plus Jakarta Sans','DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
      <text x="36" y="58" font-size="13" font-weight="600" fill="#7ee0d0" letter-spacing="1.85">${escapeXml(config.title)}</text>
      <text x="36" y="101" font-size="38" font-weight="700" fill="#ffffff" letter-spacing="-0.8">${escapeXml(compactTotal)}</text>
      <text x="36" y="124" font-size="13.5" font-weight="400" fill="#8ad5ca">${escapeXml(config.subtitle)}</text>

      <text x="36" y="162" font-size="13.5" font-weight="400" fill="#9de1d6">${stats.activeDays} active days</text>
      <text x="36" y="184" font-size="13.5" font-weight="400" fill="#9de1d6">Busiest day: ${stats.busiestDay}</text>

      <text x="36" y="420" font-size="12.5" font-weight="500" fill="#79c2b8">${escapeXml(normalizedHandle)}</text>
      ${attributionSvg}
      ${footerSvg}
    </g>

    <!-- Isometric 3D Contribution Skyline -->
    <g>
      ${cells.join('\n      ')}
    </g>
  </g>

  <rect x="0.75" y="0.75" width="958.5" height="462.5" rx="23.25" stroke="#1f706f" stroke-opacity="0.7" stroke-width="1.5"/>
</svg>`;
}
