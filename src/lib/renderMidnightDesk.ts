import { escapeXml } from './renderCollectorCard';

export interface MidnightDeskConfig {
  imageHref: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  handleBadge: string;
  showCaption: boolean;
  animated: boolean;
}

export const DEFAULT_MIDNIGHT_DESK_CONFIG: MidnightDeskConfig = {
  imageHref: '/assets/custom-profile/midnight-desk.jpg',
  eyebrow: 'LATE-NIGHT BUILDER · KOLKATA',
  headline: 'Keep Coding. Keep Growing.',
  subtitle: 'Building ERA AI Agent · Crafting intelligent systems after midnight',
  handleBadge: '@sailiknanda',
  showCaption: true,
  animated: true,
};

export function renderMidnightDeskSvg(config: MidnightDeskConfig): string {
  const safeHref = escapeXml(config.imageHref || DEFAULT_MIDNIGHT_DESK_CONFIG.imageHref);
  const eyebrow = escapeXml((config.eyebrow || '').trim() || DEFAULT_MIDNIGHT_DESK_CONFIG.eyebrow);
  const headline = escapeXml((config.headline || '').trim() || DEFAULT_MIDNIGHT_DESK_CONFIG.headline);
  const subtitle = escapeXml((config.subtitle || '').trim() || DEFAULT_MIDNIGHT_DESK_CONFIG.subtitle);
  const handle = escapeXml((config.handleBadge || '').trim() || DEFAULT_MIDNIGHT_DESK_CONFIG.handleBadge);

  const badgeWidth = Math.max(150, Math.min(260, handle.length * 9.2 + 52));
  const badgeX = 1156 - badgeWidth;
  const dotX = badgeX + 22;
  const badgeTextX = badgeX + 38;

  const animationCss = config.animated
    ? `<style>
    .md-dot { animation: mdAmberPulse 2.6s ease-in-out infinite; }
    .md-dot-ring { transform-origin: ${dotX}px 614px; animation: mdRingExpand 2.6s ease-out infinite; }
    @keyframes mdAmberPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.52; }
    }
    @keyframes mdRingExpand {
      0% { transform: scale(1); opacity: 0.65; }
      75% { transform: scale(2.2); opacity: 0; }
      100% { transform: scale(2.2); opacity: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      .md-dot, .md-dot-ring { animation: none !important; }
    }
  </style>`
    : '';

  const captionLayer = config.showCaption
    ? `
    <!-- Bottom cinema vignette gradient (keeps artwork 100% crisp above y=440) -->
    <rect x="0" y="420" width="1200" height="255" fill="url(#mdBottomScrim)"/>
    <line x1="44" y1="544" x2="1156" y2="544" stroke="url(#mdDividerGrad)" stroke-width="1"/>

    <!-- Editorial closing caption -->
    <g font-family="'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
      <text x="44" y="574" font-family="'JetBrains Mono','Fira Code',monospace" font-size="12.5" font-weight="600" fill="#f0c36d" letter-spacing="2.2">${eyebrow}</text>
      <text x="44" y="614" font-family="'Space Grotesk','Inter',sans-serif" font-size="34" font-weight="700" fill="#f8fafc" letter-spacing="-0.6">${headline}</text>
      <text x="44" y="642" font-size="15.5" font-weight="400" fill="#cbd5e1" fill-opacity="0.92">${subtitle}</text>
    </g>

    <!-- Handle glass badge -->
    <g>
      <rect x="${badgeX}" y="594" width="${badgeWidth}" height="40" rx="20" fill="#090c14" fill-opacity="0.82" stroke="#f59e0b" stroke-opacity="0.42" stroke-width="1.2"/>
      <circle class="md-dot-ring" cx="${dotX}" cy="614" r="4.5" fill="#fbbf24" fill-opacity="0.35"/>
      <circle class="md-dot" cx="${dotX}" cy="614" r="4.2" fill="#fbbf24"/>
      <text x="${badgeTextX}" y="619" font-family="'JetBrains Mono','Fira Code',monospace" font-size="14" font-weight="600" fill="#f5ead4" letter-spacing="0.2">${handle}</text>
    </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" fill="none" role="img" aria-label="${headline} — ${handle} late-night developer desk showcase">
  ${animationCss}
  <defs>
    <clipPath id="mdCardClip">
      <rect x="0" y="0" width="1200" height="675" rx="24"/>
    </clipPath>
    <linearGradient id="mdBottomScrim" x1="0" y1="420" x2="0" y2="675" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#070910" stop-opacity="0"/>
      <stop offset="44%" stop-color="#070910" stop-opacity="0.62"/>
      <stop offset="100%" stop-color="#06080e" stop-opacity="0.94"/>
    </linearGradient>
    <linearGradient id="mdBorderGrad" x1="0" y1="0" x2="1200" y2="675" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.52"/>
      <stop offset="45%" stop-color="#334155" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.68"/>
    </linearGradient>
    <linearGradient id="mdDividerGrad" x1="44" y1="544" x2="1156" y2="544" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/>
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.34"/>
    </linearGradient>
  </defs>

  <g clip-path="url(#mdCardClip)">
    <rect x="0" y="0" width="1200" height="675" fill="#090b10"/>
    <image href="${safeHref}" x="0" y="0" width="1200" height="675" preserveAspectRatio="xMidYMid slice"/>
    ${captionLayer}
  </g>

  <rect x="0.75" y="0.75" width="1198.5" height="673.5" rx="23.25" stroke="url(#mdBorderGrad)" stroke-width="1.5"/>
</svg>`;
}
