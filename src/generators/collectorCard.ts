export interface LanguagePower {
  name: string;
  pwr: number;
}

export interface CollectorCardData {
  name: string;
  username: string;
  editionYear: number;
  subtitle: string;
  rarity: string;
  repoCount: number;
  sinceYear: number;
  stars: number;
  followers: number;
  contributions: number;
  dayStreak: number;
  languages: LanguagePower[];
  avatarHref: string;
}

export function escapeXml(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function formatNumber(value: number): string {
  return Math.max(0, Math.round(value)).toLocaleString('en-US');
}

export function computeRarity(stars: number, contributions: number): string {
  const score = stars * 10 + contributions / 50;
  if (score >= 400) return 'LEGENDARY';
  if (score >= 220) return 'EPIC';
  if (score >= 120) return 'RARE';
  return 'COMMON';
}

function renderLanguageIcon(lang: string, x: number, y: number): string {
  const key = lang.trim().toLowerCase();

  if (key === 'javascript' || key === 'js') {
    return `<g transform="translate(${x}, ${y})">
      <rect width="21" height="21" rx="4" fill="#F7DF1E"/>
      <text x="19" y="17.2" text-anchor="end" font-family="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif" font-size="11.5" font-weight="800" fill="#141414" letter-spacing="-0.6">JS</text>
    </g>`;
  }

  if (key === 'python' || key === 'py') {
    return `<g transform="translate(${x}, ${y})">
      <rect width="21" height="21" rx="4" fill="#182B46"/>
      <path d="M10.4 3.4c-2.6 0-2.45 1.12-2.45 1.12v1.8h3.7v.6H6.15S3.8 6.65 3.8 10.35s2.05 3.55 2.05 3.55h1.22v-1.72s-.07-2.05 2.02-2.05h3.48s1.95.03 1.95-1.88V5.22S14.8 3.4 10.4 3.4zm-1.92 1.15a.68.68 0 1 1 0 1.36.68.68 0 0 1 0-1.36z" fill="#4B8BBE"/>
      <path d="M10.6 17.6c2.6 0 2.45-1.12 2.45-1.12v-1.8h-3.7v-.6h5.5s2.35.27 2.35-3.43-2.05-3.55-2.05-3.55h-1.22v1.72s.07 2.05-2.02 2.05H8.43s-1.95-.03-1.95 1.88v2.93s-.28 1.92 4.12 1.92zm1.92-1.15a.68.68 0 1 1 0-1.36.68.68 0 0 1 0 1.36z" fill="#FFD43B"/>
    </g>`;
  }

  if (key === 'css' || key === 'css3') {
    return `<g transform="translate(${x}, ${y})">
      <rect width="21" height="21" rx="4" fill="#7C4DFF"/>
      <path d="M4.6 4.2h11.8l-1.08 11.45-4.82 1.38-4.82-1.38L4.6 4.2z" fill="#9575CD" opacity="0.35"/>
      <path d="M6.6 6.8h7.8l-.25 2.1H9.8l.14 1.6h4.02l-.42 4.15-3.04.88-3.04-.88-.2-2.2h1.85l.1 1.05 1.29.36 1.29-.36.14-1.52H7.12L6.6 6.8z" fill="#FFFFFF"/>
    </g>`;
  }

  if (key === 'typescript' || key === 'ts') {
    return `<g transform="translate(${x}, ${y})">
      <rect width="21" height="21" rx="4" fill="#3178C6"/>
      <text x="19" y="17.2" text-anchor="end" font-family="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif" font-size="11.2" font-weight="800" fill="#FFFFFF" letter-spacing="-0.5">TS</text>
    </g>`;
  }

  if (key === 'html' || key === 'html5') {
    return `<g transform="translate(${x}, ${y})">
      <rect width="21" height="21" rx="4" fill="#E34F26"/>
      <text x="10.5" y="15.2" text-anchor="middle" font-family="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif" font-size="11.5" font-weight="800" fill="#FFFFFF">5</text>
    </g>`;
  }

  const initials = escapeXml(lang.trim().slice(0, 2).toUpperCase() || '?');
  return `<g transform="translate(${x}, ${y})">
    <rect width="21" height="21" rx="4" fill="#2A3B56"/>
    <text x="10.5" y="14.6" text-anchor="middle" font-family="'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif" font-size="9.5" font-weight="700" fill="#E2E8F0">${initials}</text>
  </g>`;
}

export function generateCollectorCardSvg(data: CollectorCardData): string {
  const safeName = escapeXml(data.name.trim() || 'Sailik Nanda');
  const cleanHandle = data.username.trim().replace(/^@+/, '').toLowerCase() || 'sailiknanda';
  const safeHandle = escapeXml(`@${cleanHandle}`);
  const safeSubtitle = escapeXml(data.subtitle.trim() || 'JavaScript · Python developer');
  const safeRarity = escapeXml((data.rarity || 'COMMON').toUpperCase());
  const metaLine = `${safeRarity}  ·  ${Math.max(0, Math.round(data.repoCount))} REPOS  ·  SINCE ${Math.round(data.sinceYear)}`;
  const editionLine = `COLLECTOR'S EDITION  ·  ${Math.round(data.editionYear)}`;

  const starsStr = formatNumber(data.stars);
  const followersStr = formatNumber(data.followers);
  const contributionsStr = formatNumber(data.contributions);
  const streakStr = formatNumber(data.dayStreak);

  // Measure star icon X position dynamically based on digit count so star sits tightly before number
  const starDigits = starsStr.length;
  const starTextX = 385;
  const starIconX = starTextX - starDigits * 10.2 - 14;

  const topLanguages = data.languages.slice(0, 3);
  const languageRows = topLanguages
    .map((lang, idx) => {
      const rowY = 338 + idx * 31;
      const textY = rowY + 15.5;
      return `
      ${renderLanguageIcon(lang.name, 73, rowY)}
      <text x="104" y="${textY}" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="15.5" font-weight="500" fill="#F1F5FB">${escapeXml(lang.name)}</text>
      <text x="385" y="${textY}" text-anchor="end" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="#89A6CA" letter-spacing="0.35">${Math.max(0, Math.round(lang.pwr))} PWR</text>`;
    })
    .join('');

  const stats = [
    { label: 'STARS', value: starsStr, grad: 'url(#statCyanMint)' },
    { label: 'FOLLOWERS', value: followersStr, grad: 'url(#statEmerald)' },
    { label: 'CONTRIBUTIONS', value: contributionsStr, grad: 'url(#statCyanMint)' },
    { label: 'DAY STREAK', value: streakStr, grad: 'url(#statEmerald)' },
  ];

  const statBoxes = stats
    .map((stat, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 466 + col * 224;
      const by = 236 + row * 112;
      return `
    <g>
      <rect x="${bx}" y="${by}" width="206" height="94" rx="16" fill="#0F101B" stroke="#24263B" stroke-width="1.25"/>
      <rect x="${bx + 1}" y="${by + 1}" width="204" height="92" rx="15" fill="url(#statBoxSheen)" opacity="0.45"/>
      <text x="${bx + 22}" y="${by + 48}" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="34" font-weight="600" letter-spacing="-0.8" fill="${stat.grad}">${escapeXml(stat.value)}</text>
      <text x="${bx + 22}" y="${by + 73}" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.5" font-weight="600" letter-spacing="1.7" fill="#8A8FA6">${stat.label}</text>
    </g>`;
    })
    .join('');

  const avatarMarkup = data.avatarHref
    ? `<image x="73" y="96" width="312" height="196" preserveAspectRatio="xMidYMid slice" clip-path="url(#cardPhotoClip)" href="${escapeXml(data.avatarHref)}"/>`
    : `<rect x="73" y="96" width="312" height="196" rx="12" fill="url(#avatarFallbackBg)"/>
       <text x="229" y="204" text-anchor="middle" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="44" font-weight="700" fill="#7DD3FC">${escapeXml(safeName.slice(0, 2).toUpperCase())}</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="490" viewBox="0 0 960 490" role="img" aria-label="${safeName} (${safeHandle}) Collector's Edition GitHub Profile Card">
  <defs>
    <!-- Outer dark panel subtle surface -->
    <linearGradient id="panelBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090912"/>
      <stop offset="55%" stop-color="#07070E"/>
      <stop offset="100%" stop-color="#06060C"/>
    </linearGradient>

    <!-- Soft ambient glow behind the tilted holographic card -->
    <radialGradient id="ambientHoloGlow" cx="25%" cy="50%" r="38%">
      <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.14"/>
      <stop offset="45%" stop-color="#8B5CF6" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#07070E" stop-opacity="0"/>
    </radialGradient>

    <!-- Multi-layer 4-corner iridescent holographic border matching Collector's Edition -->
    <linearGradient id="holoBase" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7A63FF"/>
      <stop offset="30%" stop-color="#2CD8F8"/>
      <stop offset="58%" stop-color="#48EF9E"/>
      <stop offset="82%" stop-color="#C882EA"/>
      <stop offset="100%" stop-color="#FF78C5"/>
    </linearGradient>
    <radialGradient id="holoTopLeft" cx="6%" cy="8%" r="48%">
      <stop offset="0%" stop-color="#7B5CFF" stop-opacity="1"/>
      <stop offset="65%" stop-color="#5B7FFF" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#5B7FFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="holoTopRight" cx="94%" cy="14%" r="52%">
      <stop offset="0%" stop-color="#3BF2CA" stop-opacity="0.98"/>
      <stop offset="60%" stop-color="#3CECA4" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#3CECA4" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="holoBottomLeft" cx="8%" cy="92%" r="48%">
      <stop offset="0%" stop-color="#27E6C5" stop-opacity="1"/>
      <stop offset="55%" stop-color="#32D1EB" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#32D1EB" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="holoBottomRight" cx="92%" cy="92%" r="52%">
      <stop offset="0%" stop-color="#FF76C6" stop-opacity="1"/>
      <stop offset="52%" stop-color="#EA7BE0" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#EA7BE0" stop-opacity="0"/>
    </radialGradient>

    <!-- Inner dark glass card fill -->
    <linearGradient id="innerCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#131729"/>
      <stop offset="48%" stop-color="#0E111D"/>
      <stop offset="100%" stop-color="#141125"/>
    </linearGradient>
    <linearGradient id="innerCardSheen" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5CE1FF" stop-opacity="0.09"/>
      <stop offset="35%" stop-color="#FFFFFF" stop-opacity="0.02"/>
      <stop offset="70%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#FF79C6" stop-opacity="0.08"/>
    </linearGradient>

    <!-- Photo bottom vignette & fallback -->
    <linearGradient id="photoVignette" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.06"/>
      <stop offset="72%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#0A0D18" stop-opacity="0.32"/>
    </linearGradient>
    <linearGradient id="avatarFallbackBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#172338"/>
      <stop offset="100%" stop-color="#1E1833"/>
    </linearGradient>

    <!-- Stat number gradients -->
    <linearGradient id="statCyanMint" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#32D1E2"/>
      <stop offset="100%" stop-color="#52E5BC"/>
    </linearGradient>
    <linearGradient id="statEmerald" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#44DF9B"/>
      <stop offset="100%" stop-color="#5BEBA7"/>
    </linearGradient>
    <linearGradient id="statBoxSheen" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>

    <clipPath id="holoCardClip">
      <rect x="44" y="29" width="370" height="432" rx="26"/>
    </clipPath>
    <clipPath id="cardPhotoClip">
      <rect x="73" y="96" width="312" height="196" rx="12"/>
    </clipPath>
    <filter id="holoShadow" x="-12%" y="-12%" width="124%" height="124%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000000" flood-opacity="0.55"/>
    </filter>
  </defs>

  <!-- Outer Rounded Dark Container -->
  <rect x="0" y="0" width="960" height="490" rx="28" fill="url(#panelBg)"/>
  <rect x="0.75" y="0.75" width="958.5" height="488.5" rx="27.25" fill="none" stroke="#181929" stroke-width="1.5"/>
  <rect x="0" y="0" width="960" height="490" rx="28" fill="url(#ambientHoloGlow)"/>

  <!-- Left 3D-Tilted Holographic Trading Card -->
  <g transform="rotate(1.15, 229, 245)" filter="url(#holoShadow)">
    <!-- Iridescent Multi-Stop Holographic Frame -->
    <g clip-path="url(#holoCardClip)">
      <rect x="44" y="29" width="370" height="432" rx="26" fill="url(#holoBase)"/>
      <rect x="44" y="29" width="370" height="432" rx="26" fill="url(#holoTopLeft)"/>
      <rect x="44" y="29" width="370" height="432" rx="26" fill="url(#holoTopRight)"/>
      <rect x="44" y="29" width="370" height="432" rx="26" fill="url(#holoBottomLeft)"/>
      <rect x="44" y="29" width="370" height="432" rx="26" fill="url(#holoBottomRight)"/>
    </g>

    <!-- Inner Dark Card Body -->
    <rect x="53" y="38" width="352" height="414" rx="18" fill="url(#innerCardBg)"/>
    <rect x="53" y="38" width="352" height="414" rx="18" fill="url(#innerCardSheen)" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1"/>

    <!-- Card Header: Name + Star Rating -->
    <text x="73" y="76" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="25" font-weight="600" letter-spacing="-0.45" fill="#F5F7FC">${safeName}</text>
    <path transform="translate(${starIconX.toFixed(1)}, 62) scale(0.74)" d="M10 1.4l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.01l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.4z" fill="#F5C642"/>
    <text x="${starTextX}" y="75" text-anchor="end" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="16" font-weight="600" fill="#E8CA6E">${escapeXml(starsStr)}</text>

    <!-- Portrait Photo -->
    ${avatarMarkup}
    <rect x="73" y="96" width="312" height="196" rx="12" fill="url(#photoVignette)" stroke="#FFFFFF" stroke-opacity="0.09" stroke-width="1"/>

    <!-- Rarity & Repo Metadata -->
    <text x="73" y="320" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.5" font-weight="600" letter-spacing="1.45" fill="#88A0BA">${metaLine}</text>

    <!-- Top Languages & Power Ratings -->${languageRows}
  </g>

  <!-- Right Side Profile Summary & Stat Grid -->
  <g>
    <text x="466" y="106" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="13" font-weight="600" letter-spacing="2.45" fill="#7EA9CF">${editionLine}</text>
    <text x="464" y="164" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="50" font-weight="700" letter-spacing="-1.4" fill="#FFFFFF">${safeHandle}</text>
    <text x="466" y="197" font-family="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="16.5" font-weight="400" fill="#979CB2">${safeSubtitle}</text>

    <!-- 2x2 Metric Cards -->${statBoxes}
  </g>
</svg>`;
}
