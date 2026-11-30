export interface LanguagePower {
  name: string;
  power: number;
}

export interface CollectorCardConfig {
  name: string;
  handle: string;
  subtitle: string;
  stars: number;
  followers: number;
  contributions: number;
  dayStreak: number;
  reposCount: number;
  sinceYear: number;
  editionYear: number;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  languages: LanguagePower[];
  avatarHref: string;
  footerLabel: string;
  animated?: boolean;
}

export const DEFAULT_SAILIK_CONFIG: CollectorCardConfig = {
  name: 'Sailik Nanda',
  handle: '@sailiknanda',
  subtitle: 'JavaScript · Python developer',
  stars: 10,
  followers: 1,
  contributions: 1913,
  dayStreak: 3,
  reposCount: 6,
  sinceYear: 2025,
  editionYear: 2026,
  rarity: 'COMMON',
  languages: [
    { name: 'JavaScript', power: 41 },
    { name: 'Python', power: 31 },
    { name: 'CSS', power: 13 },
  ],
  avatarHref: '/avatar.png',
  footerLabel: 'github.com/SailikNanda',
  animated: true,
};

export function escapeXml(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatCount(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  return safe.toLocaleString('en-US');
}

export function computeRarity(stars: number, contributions: number): CollectorCardConfig['rarity'] {
  if (stars >= 500 || contributions >= 5000) return 'LEGENDARY';
  if (stars >= 150 || contributions >= 3000) return 'EPIC';
  if (stars >= 40 || contributions >= 2200) return 'RARE';
  return 'COMMON';
}

export function renderLanguageIcon(lang: string, x: number, y: number): string {
  const key = lang.trim().toLowerCase();

  if (key === 'javascript' || key === 'js') {
    return [
      `<g transform="translate(${x},${y})">`,
      `<rect width="20" height="20" rx="3.5" fill="#f7df1e"/>`,
      `<text x="18" y="16.5" text-anchor="end" font-family="'Plus Jakarta Sans','Segoe UI',Arial,sans-serif" font-size="11" font-weight="800" fill="#111827" letter-spacing="-0.4">JS</text>`,
      `</g>`,
    ].join('');
  }

  if (key === 'typescript' || key === 'ts') {
    return [
      `<g transform="translate(${x},${y})">`,
      `<rect width="20" height="20" rx="3.5" fill="#3178c6"/>`,
      `<text x="18" y="16.5" text-anchor="end" font-family="'Plus Jakarta Sans','Segoe UI',Arial,sans-serif" font-size="11" font-weight="800" fill="#ffffff" letter-spacing="-0.4">TS</text>`,
      `</g>`,
    ].join('');
  }

  if (key === 'python' || key === 'py') {
    return [
      `<g transform="translate(${x},${y})">`,
      `<rect width="20" height="20" rx="3.5" fill="#2b4f78"/>`,
      `<path d="M9.9 3.1c-2.6 0-2.5 1.1-2.5 1.1v1.2h2.6v.4H6.4S4.6 5.6 4.6 8.3s1.5 2.6 1.5 2.6h.9V9.6s-.1-1.6 1.6-1.6h2.7s1.5 0 1.5-1.5V4.4s.2-1.3-2.9-1.3zm-1.4.8a.55.55 0 1 1 0 1.1.55.55 0 0 1 0-1.1z" fill="#63b3ed"/>`,
      `<path d="M10.1 16.9c2.6 0 2.5-1.1 2.5-1.1v-1.2h-2.6v-.4h3.6s1.8.2 1.8-2.5-1.5-2.6-1.5-2.6h-.9v1.3s.1 1.6-1.6 1.6H8.7s-1.5 0-1.5 1.5v2.1s-.2 1.3 2.9 1.3zm1.4-.8a.55.55 0 1 1 0-1.1.55.55 0 0 1 0-1.1z" fill="#ffd43b"/>`,
      `</g>`,
    ].join('');
  }

  if (key === 'css' || key === 'css3') {
    return [
      `<g transform="translate(${x},${y})">`,
      `<rect width="20" height="20" rx="3.5" fill="#7e57c2"/>`,
      `<path d="M4.2 3.8h11.6l-1.05 11.4L10 16.6l-4.75-1.4L4.2 3.8z" fill="#5e35b1" opacity="0.45"/>`,
      `<path d="M6.4 6.2h7.3l-.22 1.85h-3.6l3.4.01-.2 1.75h-4.7l.12 1.45h2.9l-.2 1.7-1.2.35-1.2-.35-.08-.95H7.05l.18 2.15 2.77.82 2.77-.82.43-4.65.16-1.7.15-1.6H6.4z" fill="#ffffff"/>`,
      `</g>`,
    ].join('');
  }

  if (key === 'html' || key === 'html5') {
    return [
      `<g transform="translate(${x},${y})">`,
      `<rect width="20" height="20" rx="3.5" fill="#e34f26"/>`,
      `<text x="10" y="14.5" text-anchor="middle" font-family="'Plus Jakarta Sans','Segoe UI',Arial,sans-serif" font-size="11" font-weight="800" fill="#ffffff">5</text>`,
      `</g>`,
    ].join('');
  }

  const fallbackPalette: Record<string, string> = {
    rust: '#dea584',
    go: '#00add8',
    java: '#b07219',
    'c++': '#f34b7d',
    c: '#555555',
    shell: '#89e051',
    kotlin: '#a97bff',
    dart: '#00b4ab',
  };
  const fill = fallbackPalette[key] ?? '#38bdf8';
  const initials = escapeXml(lang.trim().slice(0, 2).toUpperCase() || '??');

  return [
    `<g transform="translate(${x},${y})">`,
    `<rect width="20" height="20" rx="3.5" fill="${fill}"/>`,
    `<text x="10" y="14" text-anchor="middle" font-family="'Plus Jakarta Sans','Segoe UI',Arial,sans-serif" font-size="9.5" font-weight="700" fill="#0b0f19">${initials}</text>`,
    `</g>`,
  ].join('');
}

export function renderCollectorCardSvg(config: CollectorCardConfig): string {
  const safeName = escapeXml(config.name);
  const normalizedHandle = config.handle.startsWith('@')
    ? config.handle
    : `@${config.handle}`;
  const safeHandle = escapeXml(normalizedHandle);
  const safeSubtitle = escapeXml(config.subtitle);
  const starsText = formatCount(config.stars);
  const followersText = formatCount(config.followers);
  const contributionsText = formatCount(config.contributions);
  const streakText = formatCount(config.dayStreak);
  const metaLine = escapeXml(
    `${config.rarity} · ${Math.max(0, Math.round(config.reposCount))} REPOS · SINCE ${Math.round(config.sinceYear)}`
  );
  const editionLine = escapeXml(`COLLECTOR'S EDITION · ${Math.round(config.editionYear)}`);
  const footerLine = escapeXml(config.footerLabel.trim());

  const topLangs = config.languages.slice(0, 3);
  const langRowsSvg = topLangs
    .map((item, idx) => {
      const iconY = 315 + idx * 29;
      const textY = 330 + idx * 29;
      const pwr = `${Math.max(0, Math.round(item.power))} PWR`;
      return [
        renderLanguageIcon(item.name, 79, iconY),
        `<text x="109" y="${textY}" font-size="15" font-weight="500" fill="#edf2f7" letter-spacing="-0.15">${escapeXml(item.name)}</text>`,
        `<text x="401" y="${textY}" text-anchor="end" font-size="13.5" font-weight="500" fill="#8b9ab2" letter-spacing="0.25">${escapeXml(pwr)}</text>`,
      ].join('');
    })
    .join('');

  const statTiles = [
    { x: 478, y: 214, value: starsText, label: 'STARS', grad: 'url(#statCyan)' },
    { x: 682, y: 214, value: followersText, label: 'FOLLOWERS', grad: 'url(#statMint)' },
    { x: 478, y: 314, value: contributionsText, label: 'CONTRIBUTIONS', grad: 'url(#statCyan)' },
    { x: 682, y: 314, value: streakText, label: 'DAY STREAK', grad: 'url(#statMint)' },
  ];

  const statsSvg = statTiles
    .map(
      (tile) => `
    <g class="stat-tile">
      <rect class="stat-tile-bg" x="${tile.x}" y="${tile.y}" width="188" height="86" rx="13" fill="url(#tileBg)" stroke="#1f2438" stroke-width="1.2"/>
      <text x="${tile.x + 21}" y="${tile.y + 42}" font-size="31" font-weight="500" fill="${tile.grad}" letter-spacing="-0.6">${escapeXml(tile.value)}</text>
      <text x="${tile.x + 21}" y="${tile.y + 66}" font-size="11" font-weight="500" fill="#7c879c" letter-spacing="1.45">${tile.label}</text>
    </g>`
    )
    .join('');

  // Calculate star X position based on starsText digit length so the star hugs the number cleanly
  const starOffsetX = 396 - starsText.length * 10 - 14;
  const isAnimated = config.animated !== false;

  const avatarMarkup = config.avatarHref
    ? `<image x="79" y="83" width="322" height="232" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" href="${escapeXml(config.avatarHref)}" xlink:href="${escapeXml(config.avatarHref)}"/>`
    : `<rect x="79" y="96" width="322" height="184" rx="10" fill="#172030"/>`;

  const animationStyle = isAnimated
    ? `<style>
    .holo-card-anim {
      transform-box: view-box;
      transform-origin: 240px 228px;
      animation: holoFloat 5.2s ease-in-out infinite;
      transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .holo-card-anim:hover {
      animation-play-state: paused;
      transform: translateY(-11px) translateX(4px) rotate(-1.6deg) scale(1.032);
    }
    .stat-tile-bg {
      transition: stroke 180ms ease, fill 180ms ease;
    }
    .stat-tile:hover .stat-tile-bg {
      stroke: #38d2e2;
    }
    @keyframes holoFloat {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-6px) rotate(-0.7deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .holo-card-anim {
        animation: none !important;
      }
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="960" height="456" viewBox="0 0 960 456" fill="none" role="img" aria-label="${safeName} GitHub Collector's Edition Profile Card">
  ${animationStyle}
  <defs>
    <linearGradient id="outerBg" x1="0" y1="0" x2="960" y2="456" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#08090f"/>
      <stop offset="55%" stop-color="#06070c"/>
      <stop offset="100%" stop-color="#05060a"/>
    </linearGradient>

    <linearGradient id="holoBase" x1="56" y1="38" x2="424" y2="418" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7c5cff"/>
      <stop offset="32%" stop-color="#38bdf8"/>
      <stop offset="68%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#f472b6"/>
    </linearGradient>

    <radialGradient id="holoTopLeft" cx="66" cy="48" r="200" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7c4dff" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="#6366f1" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="holoTopRight" cx="416" cy="54" r="210" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4ade80" stop-opacity="0.95"/>
      <stop offset="52%" stop-color="#2dd4bf" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="holoBottomLeft" cx="72" cy="408" r="205" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.95"/>
      <stop offset="52%" stop-color="#38bdf8" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="holoBottomRight" cx="412" cy="410" r="200" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f472b6" stop-opacity="0.98"/>
      <stop offset="48%" stop-color="#f9a8d4" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#f472b6" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="innerCardBg" x1="63" y1="45" x2="417" y2="411" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#141927"/>
      <stop offset="42%" stop-color="#0f131f"/>
      <stop offset="100%" stop-color="#0b0e18"/>
    </linearGradient>

    <linearGradient id="photoGlaze" x1="79" y1="96" x2="401" y2="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7c5cff" stop-opacity="0.22"/>
      <stop offset="45%" stop-color="#38bdf8" stop-opacity="0.08"/>
      <stop offset="80%" stop-color="#34d399" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#f472b6" stop-opacity="0.12"/>
    </linearGradient>

    <linearGradient id="photoVignette" x1="0" y1="96" x2="0" y2="280" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0b0e18" stop-opacity="0.15"/>
      <stop offset="68%" stop-color="#0b0e18" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#0b0e18" stop-opacity="0.38"/>
    </linearGradient>

    <linearGradient id="foilSheen" x1="63" y1="45" x2="417" y2="411" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.07"/>
      <stop offset="35%" stop-color="#ffffff" stop-opacity="0.02"/>
      <stop offset="65%" stop-color="#38bdf8" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="#f472b6" stop-opacity="0.06"/>
    </linearGradient>

    <linearGradient id="tileBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#101321"/>
      <stop offset="100%" stop-color="#0c0e18"/>
    </linearGradient>

    <linearGradient id="statCyan" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38d2e2"/>
      <stop offset="100%" stop-color="#45dfb9"/>
    </linearGradient>

    <linearGradient id="statMint" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#47e0ad"/>
      <stop offset="100%" stop-color="#5ae896"/>
    </linearGradient>

    <clipPath id="holoFrameClip">
      <rect x="56" y="38" width="368" height="380" rx="22"/>
    </clipPath>

    <clipPath id="innerCardClip">
      <rect x="63" y="45" width="354" height="366" rx="16"/>
    </clipPath>

    <clipPath id="photoClip">
      <rect x="79" y="96" width="322" height="184" rx="10"/>
    </clipPath>

    <filter id="cardShadow" x="30" y="18" width="420" height="420" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000000" flood-opacity="0.55"/>
    </filter>
  </defs>

  <!-- Outer Dark Collector Panel -->
  <rect x="0" y="0" width="960" height="456" rx="26" fill="url(#outerBg)"/>

  <!-- Left Holographic Collector Trading Card (subtle clockwise tilt + animated hover/foil shimmer) -->
  <g transform="rotate(1.1 240 228)" filter="url(#cardShadow)" font-family="'Plus Jakarta Sans','DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
    <g class="holo-card-anim">
      <g clip-path="url(#holoFrameClip)">
        <rect x="56" y="38" width="368" height="380" fill="url(#holoBase)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoTopLeft)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoTopRight)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoBottomLeft)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoBottomRight)"/>
      </g>

      <!-- Inner Card Surface -->
      <rect x="63" y="45" width="354" height="366" rx="16" fill="url(#innerCardBg)"/>
      <rect x="63" y="45" width="354" height="366" rx="16" fill="url(#foilSheen)" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>

      <!-- Card Header: Display Name + Gold Star Count -->
      <text x="79" y="80" font-size="24" font-weight="600" fill="#ffffff" letter-spacing="-0.4">${safeName}</text>
      <g transform="translate(${starOffsetX.toFixed(1)}, 66.5)">
        <path d="M6.2 0.5L7.9 4.25L12 4.7L8.9 7.45L9.75 11.5L6.2 9.45L2.65 11.5L3.5 7.45L0.4 4.7L4.5 4.25L6.2 0.5Z" fill="#f5c542"/>
      </g>
      <text x="401" y="78" text-anchor="end" font-size="15.5" font-weight="600" fill="#f5c542" letter-spacing="-0.2">${escapeXml(starsText)}</text>

      <!-- Portrait Photo Frame with Holographic Foil Glaze -->
      ${avatarMarkup}
      <rect x="79" y="96" width="322" height="184" rx="10" fill="url(#photoGlaze)"/>
      <rect x="79" y="96" width="322" height="184" rx="10" fill="url(#photoVignette)"/>
      <rect x="79.5" y="96.5" width="321" height="183" rx="9.5" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>

      <!-- Rarity / Repo / Since Metadata Line -->
      <text x="79" y="303" font-size="11" font-weight="600" fill="#7c96bc" letter-spacing="1.35">${metaLine}</text>

      <!-- Language Power Rows -->
      ${langRowsSvg}
    </g>
  </g>

  <!-- Right Identity & Stat Tiles Panel -->
  <g font-family="'Plus Jakarta Sans','DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
    <text x="478" y="92" font-size="11.5" font-weight="600" fill="#7ba3c7" letter-spacing="2.2">${editionLine}</text>
    <text x="475" y="148" font-size="45" font-weight="600" fill="#ffffff" letter-spacing="-1.2">${safeHandle}</text>
    <text x="478" y="179" font-size="16" font-weight="400" fill="#99a4b8" letter-spacing="-0.15">${safeSubtitle}</text>

    ${statsSvg}

    ${footerLine ? `<text x="928" y="434" text-anchor="end" font-size="11" font-weight="500" fill="#636c7e" letter-spacing="0.2">${footerLine}</text>` : ''}
  </g>
</svg>`;
}
