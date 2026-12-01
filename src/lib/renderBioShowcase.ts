import { escapeXml } from './renderCollectorCard';

export interface BioShowcaseConfig {
  name: string;
  tagline: string;
  statusPill: string;
  education: string;
  building: string;
  focus: string;
  location: string;
  animated: boolean;
}

export const DEFAULT_BIO_SHOWCASE_CONFIG: BioShowcaseConfig = {
  name: 'Sailik Nanda',
  tagline: 'B.Tech Student · AI Agent Builder · West Bengal, India',
  statusPill: 'BUILDING ERA AI',
  education: 'B.Tech, MAKAUT — Information Technology',
  building: 'ERA — Jarvis-inspired personal AI Agent',
  focus: 'AI Agents & Voice-Based Interaction',
  location: 'West Bengal, India',
  animated: true,
};

export function renderHeroTitleSvg(name = 'Sailik Nanda', animated = true): string {
  const safeName = escapeXml((name || '').trim() || 'Sailik Nanda');

  const gradAnim = animated
    ? `<animate attributeName="x1" values="-360;960;-360" dur="5.2s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="240;1560;240" dur="5.2s" repeatCount="indefinite"/>`
    : '';

  const lineAnim = animated
    ? `<animate attributeName="x1" values="-200;960;-200" dur="4.2s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="260;1420;260" dur="4.2s" repeatCount="indefinite"/>`
    : '';

  const css = animated
    ? `<style>
    .ht-word { animation: htFloat 3.6s ease-in-out infinite; }
    @keyframes htFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-3.5px); }
    }
    .ht-wave { transform-origin: 18px 20px; animation: htWaveTilt 2.8s ease-in-out infinite; }
    @keyframes htWaveTilt {
      0%, 100% { transform: rotate(0deg) scale(1); }
      25% { transform: rotate(-7deg) scale(1.06); }
      60% { transform: rotate(6deg) scale(1.06); }
    }
    .ht-sub { animation: htSubGlow 3.2s ease-in-out infinite; }
    @keyframes htSubGlow {
      0%, 100% { opacity: 0.82; }
      50% { opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .ht-word, .ht-wave, .ht-sub { animation: none !important; }
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="148" viewBox="0 0 960 148" fill="none" role="img" aria-label="Hey I'm ${safeName}">
  ${css}
  <defs>
    <linearGradient id="htTextGrad" x1="80" y1="0" x2="880" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#36d1dc"/>
      <stop offset="26%" stop-color="#60a5fa"/>
      <stop offset="52%" stop-color="#c084fc"/>
      <stop offset="76%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#36d1dc"/>
      ${gradAnim}
    </linearGradient>
    <linearGradient id="htUnderlineGrad" x1="120" y1="0" x2="840" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#ff512f"/>
      <stop offset="30%" stop-color="#f09819"/>
      <stop offset="60%" stop-color="#36d1dc"/>
      <stop offset="85%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#ff512f"/>
      ${lineAnim}
    </linearGradient>
    <filter id="htGlow" x="-10%" y="-25%" width="120%" height="160%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <g class="ht-word">
    <!-- Glow backdrop copies for lush neon depth -->
    <text x="274" y="76" text-anchor="end" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" fill-opacity="0.34" filter="url(#htGlow)" letter-spacing="-1.2">Hey</text>
    <text x="352" y="76" text-anchor="start" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" fill-opacity="0.34" filter="url(#htGlow)" letter-spacing="-1.2">I'm ${safeName}</text>

    <!-- Main crisp flowing-gradient display text -->
    <text x="274" y="76" text-anchor="end" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" letter-spacing="-1.2">Hey</text>
    <text x="352" y="76" text-anchor="start" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" letter-spacing="-1.2">I'm ${safeName}</text>

    <!-- Animated vector Developer-at-Laptop emblem cleanly seated between Hey & I'm -->
    <g transform="translate(286, 29) scale(1.48)">
      <g class="ht-wave">
        <path d="M18 4 C12 4 8 8.5 8 14 L8 18 L28 18 L28 14 C28 8.5 24 4 18 4 Z" fill="#38bdf8"/>
        <circle cx="18" cy="14" r="5.5" fill="#fde2c8"/>
        <rect x="13" y="12.5" width="4" height="2.6" rx="1" stroke="#1e293b" stroke-width="1.3" fill="#ffffff"/>
        <rect x="19" y="12.5" width="4" height="2.6" rx="1" stroke="#1e293b" stroke-width="1.3" fill="#ffffff"/>
        <line x1="17" y1="13.8" x2="19" y2="13.8" stroke="#1e293b" stroke-width="1.1"/>
        <path d="M8 24 C8 20.5 11.5 18.5 18 18.5 C24.5 18.5 28 20.5 28 24 L29 30 L7 30 Z" fill="#6366f1"/>
        <rect x="10" y="21.5" width="16" height="10" rx="1.8" fill="#e2e8f0" stroke="#475569" stroke-width="1.1"/>
        <circle cx="18" cy="26.5" r="1.5" fill="#38bdf8"/>
        <rect x="7" y="31.2" width="22" height="2.2" rx="1.1" fill="#94a3b8"/>
      </g>
    </g>
  </g>

  <!-- Flowing animated underline bar -->
  <rect x="150" y="96" width="660" height="3.5" rx="1.75" fill="url(#htUnderlineGrad)"/>

  <!-- Bold designer monospace subtitle -->
  <text class="ht-sub" x="480" y="128" text-anchor="middle" font-family="'JetBrains Mono','Fira Code',ui-monospace,monospace" font-size="16" font-weight="700" letter-spacing="1.4">
    <tspan fill="#36d1dc">B.TECH · MAKAUT (IT)</tspan>
    <tspan fill="#475569">  ✦  </tspan>
    <tspan fill="#c084fc">AI AGENT BUILDER</tspan>
    <tspan fill="#475569">  ✦  </tspan>
    <tspan fill="#fbbf24">CREATOR OF ERA</tspan>
  </text>
</svg>`;
}

export function renderAboutBioSvg(config: BioShowcaseConfig = DEFAULT_BIO_SHOWCASE_CONFIG): string {
  const name = escapeXml((config.name || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.name);
  const tagline = escapeXml((config.tagline || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.tagline);
  const statusPill = escapeXml((config.statusPill || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.statusPill);
  const education = escapeXml((config.education || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.education);
  const building = escapeXml((config.building || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.building);
  const focus = escapeXml((config.focus || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.focus);
  const location = escapeXml((config.location || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.location);

  const gradAnim = config.animated
    ? `<animate attributeName="x1" values="-280;760;-280" dur="5s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="220;1260;220" dur="5s" repeatCount="indefinite"/>`
    : '';

  const barAnim = config.animated
    ? `<animate attributeName="x1" values="-400;960;-400" dur="4.5s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="240;1600;240" dur="4.5s" repeatCount="indefinite"/>`
    : '';

  const animationCss = config.animated
    ? `<style>
    .ab-cursor { animation: abBlink 0.95s steps(1, end) infinite; }
    @keyframes abBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .ab-pulse-dot { animation: abDotPulse 2.1s ease-in-out infinite; }
    .ab-pulse-ring { transform-origin: 736px 62px; animation: abRingOut 2.1s ease-out infinite; }
    @keyframes abDotPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
    @keyframes abRingOut {
      0% { transform: scale(1); opacity: 0.78; }
      80% { transform: scale(2.5); opacity: 0; }
      100% { transform: scale(2.5); opacity: 0; }
    }
    .ab-line { animation: abLineGlide 4.4s ease-in-out infinite; }
    .ab-line-1 { animation-delay: 0s; }
    .ab-line-2 { animation-delay: 0.55s; }
    .ab-line-3 { animation-delay: 1.1s; }
    .ab-line-4 { animation-delay: 1.65s; }
    .ab-line-5 { animation-delay: 2.2s; }
    @keyframes abLineGlide {
      0%, 100% { transform: translateX(0px); opacity: 0.92; }
      50% { transform: translateX(6px); opacity: 1; }
    }
    .ab-tile-bar { animation: abBarPulse 3.2s ease-in-out infinite; }
    @keyframes abBarPulse {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) {
      .ab-cursor, .ab-pulse-dot, .ab-pulse-ring, .ab-line, .ab-tile-bar { animation: none !important; }
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="622" viewBox="0 0 960 622" fill="none" role="img" aria-label="About ${name} — Animated Bio and Profile at a Glance">
  ${animationCss}
  <defs>
    <clipPath id="abClip">
      <rect x="0" y="0" width="960" height="622" rx="24"/>
    </clipPath>
    <linearGradient id="abBg" x1="0" y1="0" x2="960" y2="622" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0b1224"/>
      <stop offset="52%" stop-color="#090e1c"/>
      <stop offset="100%" stop-color="#130f1e"/>
    </linearGradient>
    <radialGradient id="abCyanGlow" cx="120" cy="60" r="360" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#36d1dc" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#36d1dc" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="abAmberGlow" cx="860" cy="560" r="360" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="abTopBar" x1="0" y1="0" x2="960" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#ff512f"/>
      <stop offset="25%" stop-color="#f09819"/>
      <stop offset="50%" stop-color="#36d1dc"/>
      <stop offset="75%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#ff512f"/>
      ${barAnim}
    </linearGradient>
    <linearGradient id="abTitleGrad" x1="36" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#36d1dc"/>
      <stop offset="35%" stop-color="#818cf8"/>
      <stop offset="70%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#36d1dc"/>
      ${gradAnim}
    </linearGradient>
    <linearGradient id="abBorder" x1="0" y1="0" x2="960" y2="622" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#36d1dc" stop-opacity="0.56"/>
      <stop offset="50%" stop-color="#818cf8" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.6"/>
    </linearGradient>
    <filter id="abTitleGlow" x="-8%" y="-20%" width="116%" height="150%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <g clip-path="url(#abClip)">
    <rect x="0" y="0" width="960" height="622" fill="url(#abBg)"/>
    <rect x="0" y="0" width="960" height="622" fill="url(#abCyanGlow)"/>
    <rect x="0" y="0" width="960" height="622" fill="url(#abAmberGlow)"/>
    <rect x="0" y="0" width="960" height="4.5" fill="url(#abTopBar)"/>

    <!-- BIG Designer Animated Header -->
    <g font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif">
      <text x="38" y="74" font-size="44" font-weight="800" fill="url(#abTitleGrad)" fill-opacity="0.28" filter="url(#abTitleGlow)" letter-spacing="-1">About ${name}</text>
      <text x="38" y="74" font-size="44" font-weight="800" fill="url(#abTitleGrad)" letter-spacing="-1">About ${name}</text>
      <rect class="ab-cursor" x="454" y="38" width="4.5" height="38" rx="2.25" fill="#36d1dc"/>
      <text x="38" y="106" font-family="'JetBrains Mono','Fira Code',monospace" font-size="15.5" font-weight="600" fill="#94a3b8" letter-spacing="0.4">${tagline}</text>
    </g>

    <!-- Animated Live Status Pill -->
    <g>
      <rect x="712" y="42" width="210" height="40" rx="20" fill="#0f172a" fill-opacity="0.92" stroke="#36d1dc" stroke-opacity="0.48" stroke-width="1.3"/>
      <circle class="ab-pulse-ring" cx="736" cy="62" r="5" fill="#36d1dc" fill-opacity="0.45"/>
      <circle class="ab-pulse-dot" cx="736" cy="62" r="4.5" fill="#36d1dc"/>
      <text x="752" y="67.5" font-family="'JetBrains Mono','Fira Code',monospace" font-size="13.5" font-weight="700" fill="#f1f5f9" letter-spacing="1">${statusPill}</text>
    </g>

    <!-- BIG 2x2 Profile at a Glance Designer Grid -->
    <g font-family="'Space Grotesk','Inter','Segoe UI',sans-serif">
      <!-- Tile 1 -->
      <rect x="38" y="132" width="432" height="76" rx="15" fill="#10182c" fill-opacity="0.9" stroke="#243352" stroke-width="1.2"/>
      <rect class="ab-tile-bar" x="38" y="144" width="5" height="52" rx="2.5" fill="#36d1dc"/>
      <text x="58" y="159" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#36d1dc" letter-spacing="1.8">EDUCATION</text>
      <text x="58" y="189" font-size="18" font-weight="700" fill="#f8fafc">${education}</text>

      <!-- Tile 2 -->
      <rect x="490" y="132" width="432" height="76" rx="15" fill="#10182c" fill-opacity="0.9" stroke="#243352" stroke-width="1.2"/>
      <rect class="ab-tile-bar" x="490" y="144" width="5" height="52" rx="2.5" fill="#818cf8"/>
      <text x="510" y="159" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#a5b4fc" letter-spacing="1.8">BUILDING</text>
      <text x="510" y="189" font-size="18" font-weight="700" fill="#f8fafc">${building}</text>

      <!-- Tile 3 -->
      <rect x="38" y="222" width="432" height="76" rx="15" fill="#10182c" fill-opacity="0.9" stroke="#243352" stroke-width="1.2"/>
      <rect class="ab-tile-bar" x="38" y="234" width="5" height="52" rx="2.5" fill="#f59e0b"/>
      <text x="58" y="249" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#fbbf24" letter-spacing="1.8">FOCUS</text>
      <text x="58" y="279" font-size="18" font-weight="700" fill="#f8fafc">${focus}</text>

      <!-- Tile 4 -->
      <rect x="490" y="222" width="432" height="76" rx="15" fill="#10182c" fill-opacity="0.9" stroke="#243352" stroke-width="1.2"/>
      <rect class="ab-tile-bar" x="490" y="234" width="5" height="52" rx="2.5" fill="#f472b6"/>
      <text x="510" y="249" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#f472b6" letter-spacing="1.8">BASED IN</text>
      <text x="510" y="279" font-size="18" font-weight="700" fill="#f8fafc">${location}</text>
    </g>

    <!-- Animated Gradient Divider -->
    <rect x="38" y="322" width="884" height="2" rx="1" fill="url(#abTopBar)" fill-opacity="0.45"/>

    <!-- BIG, Animated Kinetic Colored Bio Statements -->
    <g font-family="'Space Grotesk','Inter','Segoe UI',sans-serif" font-size="18.5" font-weight="500">
      <g class="ab-line ab-line-1">
        <text x="40" y="368" fill="#36d1dc" font-size="20" font-weight="800">▸</text>
        <text x="66" y="368" fill="#cbd5e1">B.Tech Student (<tspan fill="#36d1dc" font-weight="800">MAKAUT</tspan>), specializing in <tspan fill="#ffffff" font-weight="700">Information Technology</tspan></text>
      </g>

      <g class="ab-line ab-line-2">
        <text x="40" y="420" fill="#818cf8" font-size="20" font-weight="800">▸</text>
        <text x="66" y="420" fill="#cbd5e1">Architecting <tspan fill="#a5b4fc" font-weight="800">ERA</tspan> — a <tspan fill="#ffffff" font-weight="700">personal AI agent</tspan> with voice &amp; autonomous tools</text>
      </g>

      <g class="ab-line ab-line-3">
        <text x="40" y="472" fill="#f59e0b" font-size="20" font-weight="800">▸</text>
        <text x="66" y="472" fill="#cbd5e1">Exploring <tspan fill="#fbbf24" font-weight="800">AI Models</tspan>, <tspan fill="#fbbf24" font-weight="800">AI Configuration</tspan> &amp; voice-first workflows</text>
      </g>

      <g class="ab-line ab-line-4">
        <text x="40" y="524" fill="#34d399" font-size="20" font-weight="800">▸</text>
        <text x="66" y="524" fill="#cbd5e1">Based in <tspan fill="#34d399" font-weight="800">West Bengal, India</tspan> — coding dreams into digital life</text>
      </g>

      <g class="ab-line ab-line-5">
        <text x="40" y="576" fill="#c084fc" font-size="20" font-weight="800">▸</text>
        <text x="66" y="576" fill="#cbd5e1">Maintaining <tspan fill="#38bdf8" font-weight="800">Finera</tspan>, <tspan fill="#fbbf24" font-weight="800">Aurora VidGrab</tspan> &amp; <tspan fill="#c084fc" font-weight="800">ERA System Prompts</tspan></text>
      </g>
    </g>
  </g>

  <rect x="0.75" y="0.75" width="958.5" height="620.5" rx="23.25" stroke="url(#abBorder)" stroke-width="1.5"/>
</svg>`;
}

export function renderProjectsShowcaseSvg(animated = true): string {
  const headingAnim = animated
    ? `<animate attributeName="x1" values="-300;820;-300" dur="5.2s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="240;1360;240" dur="5.2s" repeatCount="indefinite"/>`
    : '';

  const eraAnim = animated
    ? `<animate attributeName="x1" values="-220;680;-220" dur="4.4s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="200;1100;200" dur="4.4s" repeatCount="indefinite"/>`
    : '';

  const barAnim = animated
    ? `<animate attributeName="x1" values="-400;960;-400" dur="4.8s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="240;1600;240" dur="4.8s" repeatCount="indefinite"/>`
    : '';

  const animationCss = animated
    ? `<style>
    .ps-dot { animation: psPulse 2s ease-in-out infinite; }
    .ps-dot-ring { transform-origin: 66px 124px; animation: psRing 2s ease-out infinite; }
    @keyframes psPulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    @keyframes psRing {
      0% { transform: scale(1); opacity: 0.72; }
      80% { transform: scale(2.4); opacity: 0; }
      100% { transform: scale(2.4); opacity: 0; }
    }
    .ps-card-float-1 { animation: psFloat 4.2s ease-in-out infinite; }
    .ps-card-float-2 { animation: psFloat 4.2s ease-in-out 0.7s infinite; }
    .ps-card-float-3 { animation: psFloat 4.2s ease-in-out 1.4s infinite; }
    @keyframes psFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    @media (prefers-reduced-motion: reduce) {
      .ps-dot, .ps-dot-ring, .ps-card-float-1, .ps-card-float-2, .ps-card-float-3 { animation: none !important; }
    }
  </style>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="656" viewBox="0 0 960 656" fill="none" role="img" aria-label="Featured Project ERA and Public Repositories Showcase">
  ${animationCss}
  <defs>
    <clipPath id="psClip">
      <rect x="0" y="0" width="960" height="656" rx="24"/>
    </clipPath>
    <linearGradient id="psBg" x1="0" y1="0" x2="960" y2="656" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0b1122"/>
      <stop offset="55%" stop-color="#090d1a"/>
      <stop offset="100%" stop-color="#14101a"/>
    </linearGradient>
    <radialGradient id="psGlowLeft" cx="160" cy="170" r="360" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#5b86e5" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#5b86e5" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="psGlowRight" cx="840" cy="520" r="360" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#f09819" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#f09819" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="psAccentBar" x1="0" y1="0" x2="960" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#36d1dc"/>
      <stop offset="35%" stop-color="#818cf8"/>
      <stop offset="70%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#36d1dc"/>
      ${barAnim}
    </linearGradient>
    <linearGradient id="psHeadingGrad" x1="38" y1="0" x2="580" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="35%" stop-color="#36d1dc"/>
      <stop offset="70%" stop-color="#c084fc"/>
      <stop offset="100%" stop-color="#f59e0b"/>
      ${headingAnim}
    </linearGradient>
    <linearGradient id="psEraTitleGrad" x1="60" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="40%" stop-color="#36d1dc"/>
      <stop offset="75%" stop-color="#a5b4fc"/>
      <stop offset="100%" stop-color="#ffffff"/>
      ${eraAnim}
    </linearGradient>
    <linearGradient id="psFineraGrad" x1="54" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#6ee7b7"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
    <linearGradient id="psAuroraGrad" x1="356" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#fb923c"/>
    </linearGradient>
    <linearGradient id="psPromptsGrad" x1="658" y1="0" x2="910" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#c084fc"/>
      <stop offset="100%" stop-color="#60a5fa"/>
    </linearGradient>
    <linearGradient id="psEraBorder" x1="38" y1="96" x2="922" y2="334" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#36d1dc" stop-opacity="0.65"/>
      <stop offset="52%" stop-color="#818cf8" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.62"/>
    </linearGradient>
    <linearGradient id="psOuterBorder" x1="0" y1="0" x2="960" y2="656" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#818cf8" stop-opacity="0.54"/>
      <stop offset="50%" stop-color="#36d1dc" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="psGlow" x="-8%" y="-20%" width="116%" height="150%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <g clip-path="url(#psClip)">
    <rect x="0" y="0" width="960" height="656" fill="url(#psBg)"/>
    <rect x="0" y="0" width="960" height="656" fill="url(#psGlowLeft)"/>
    <rect x="0" y="0" width="960" height="656" fill="url(#psGlowRight)"/>
    <rect x="0" y="0" width="960" height="4.5" fill="url(#psAccentBar)"/>

    <!-- BIG Animated Section Header -->
    <g font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif">
      <text x="38" y="68" font-size="40" font-weight="800" fill="url(#psHeadingGrad)" fill-opacity="0.28" filter="url(#psGlow)" letter-spacing="-0.8">Featured &amp; Public Projects</text>
      <text x="38" y="68" font-size="40" font-weight="800" fill="url(#psHeadingGrad)" letter-spacing="-0.8">Featured &amp; Public Projects</text>
      <text x="922" y="64" text-anchor="end" font-family="'JetBrains Mono',monospace" font-size="13.5" font-weight="700" fill="#94a3b8" letter-spacing="1.4">FLAGSHIP · 3 OPEN REPOS</text>
    </g>

    <!-- Flagship ERA Hero Card -->
    <g>
      <rect x="38" y="94" width="884" height="236" rx="18" fill="#0f172a" fill-opacity="0.92" stroke="url(#psEraBorder)" stroke-width="1.5"/>
      <circle class="ps-dot-ring" cx="66" cy="124" r="5" fill="#36d1dc" fill-opacity="0.45"/>
      <circle class="ps-dot" cx="66" cy="124" r="4.5" fill="#36d1dc"/>
      <text x="82" y="129.5" font-family="'JetBrains Mono',monospace" font-size="13" font-weight="700" fill="#36d1dc" letter-spacing="1.8">FLAGSHIP PROJECT</text>

      <!-- Active pill -->
      <rect x="676" y="108" width="224" height="32" rx="16" fill="#0d2a2f" stroke="#36d1dc" stroke-opacity="0.52" stroke-width="1.2"/>
      <text x="788" y="129" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#5eead4" letter-spacing="0.9">ACTIVE · VOICE-BASED AI</text>

      <!-- BIG Animated ERA Title -->
      <text x="62" y="182" font-family="'Space Grotesk','Segoe UI',sans-serif" font-size="38" font-weight="800" fill="url(#psEraTitleGrad)" letter-spacing="-0.8">ERA: Personal AI Agent</text>

      <text x="62" y="218" font-family="'Space Grotesk','Inter',sans-serif" font-size="17.5" font-weight="500" fill="#e2e8f0">A long-term <tspan fill="#fbbf24" font-weight="700">Jarvis-inspired</tspan> AI Agent with <tspan fill="#38bdf8" font-weight="700">voice interaction</tspan> &amp; <tspan fill="#a5b4fc" font-weight="700">agentic execution</tspan>.</text>
      <text x="62" y="246" font-family="'Inter',-apple-system,sans-serif" font-size="16" fill="#94a3b8">Creative ecosystem: email, docs, PPT generation, image generation, object detection &amp; more.</text>

      <!-- BIG Crisp Stack Chips -->
      <g font-family="'JetBrains Mono',monospace" font-size="13" font-weight="700">
        <rect x="62" y="272" width="90" height="32" rx="8" fill="#132238" stroke="#36d1dc" stroke-opacity="0.45"/>
        <text x="107" y="292.5" text-anchor="middle" fill="#67e8f9">Node.js</text>

        <rect x="162" y="272" width="98" height="32" rx="8" fill="#132238" stroke="#5b86e5" stroke-opacity="0.45"/>
        <text x="211" y="292.5" text-anchor="middle" fill="#93c5fd">Electron</text>

        <rect x="270" y="272" width="114" height="32" rx="8" fill="#132238" stroke="#818cf8" stroke-opacity="0.45"/>
        <text x="327" y="292.5" text-anchor="middle" fill="#c7d2fe">TypeScript</text>

        <rect x="394" y="272" width="68" height="32" rx="8" fill="#231c13" stroke="#f59e0b" stroke-opacity="0.5"/>
        <text x="428" y="292.5" text-anchor="middle" fill="#fbbf24">LLM</text>

        <rect x="472" y="272" width="100" height="32" rx="8" fill="#142926" stroke="#34d399" stroke-opacity="0.5"/>
        <text x="522" y="292.5" text-anchor="middle" fill="#6ee7b7">Voice AI</text>
      </g>
    </g>

    <!-- 3 BIG Public Project Cards with Gentle Staggered Float -->
    <!-- 01. Finera -->
    <g class="ps-card-float-1">
      <rect x="38" y="356" width="282" height="264" rx="18" fill="#10182b" fill-opacity="0.92" stroke="#243352" stroke-width="1.2"/>
      <rect x="38" y="356" width="282" height="4" rx="2" fill="#34d399"/>
      <text x="58" y="392" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#34d399" letter-spacing="1.4">01 · ANDROID APP</text>
      <text x="58" y="434" font-family="'Space Grotesk','Segoe UI',sans-serif" font-size="28" font-weight="800" fill="url(#psFineraGrad)" letter-spacing="-0.5">Finera</text>
      <text x="58" y="472" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1">An <tspan fill="#6ee7b7" font-weight="700">offline-first</tspan> Android</text>
      <text x="58" y="498" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1">finance tracker built</text>
      <text x="58" y="524" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1">with <tspan fill="#ffffff" font-weight="700">zero backend</tspan>.</text>
      <g font-family="'JetBrains Mono',monospace" font-size="12" font-weight="700">
        <rect x="58" y="562" width="76" height="28" rx="7" fill="#0d261e" stroke="#34d399" stroke-opacity="0.45"/>
        <text x="96" y="580.5" text-anchor="middle" fill="#6ee7b7">Android</text>
        <rect x="142" y="562" width="64" height="28" rx="7" fill="#0e2233" stroke="#38bdf8" stroke-opacity="0.45"/>
        <text x="174" y="580.5" text-anchor="middle" fill="#7dd3fc">React</text>
        <rect x="214" y="562" width="88" height="28" rx="7" fill="#0f2136" stroke="#60a5fa" stroke-opacity="0.45"/>
        <text x="258" y="580.5" text-anchor="middle" fill="#93c5fd">Capacitor</text>
      </g>
    </g>

    <!-- 02. Aurora VidGrab -->
    <g class="ps-card-float-2">
      <rect x="339" y="356" width="282" height="264" rx="18" fill="#10182b" fill-opacity="0.92" stroke="#243352" stroke-width="1.2"/>
      <rect x="339" y="356" width="282" height="4" rx="2" fill="#f59e0b"/>
      <text x="359" y="392" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#fbbf24" letter-spacing="1.4">02 · MEDIA UTILITY</text>
      <text x="359" y="434" font-family="'Space Grotesk','Segoe UI',sans-serif" font-size="27" font-weight="800" fill="url(#psAuroraGrad)" letter-spacing="-0.5">Aurora VidGrab</text>
      <text x="359" y="472" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1">A <tspan fill="#fbbf24" font-weight="700">cross-platform</tspan> video</text>
      <text x="359" y="498" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1">&amp; audio downloader for</text>
      <text x="359" y="524" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1"><tspan fill="#38bdf8" font-weight="700">1,750+ web sites</tspan>.</text>
      <g font-family="'JetBrains Mono',monospace" font-size="12" font-weight="700">
        <rect x="359" y="562" width="96" height="28" rx="7" fill="#262011" stroke="#facc15" stroke-opacity="0.45"/>
        <text x="407" y="580.5" text-anchor="middle" fill="#fde047">JavaScript</text>
        <rect x="463" y="562" width="128" height="28" rx="7" fill="#0d2330" stroke="#36d1dc" stroke-opacity="0.45"/>
        <text x="527" y="580.5" text-anchor="middle" fill="#67e8f9">Cross-platform</text>
      </g>
    </g>

    <!-- 03. ERA System Prompts -->
    <g class="ps-card-float-3">
      <rect x="640" y="356" width="282" height="264" rx="18" fill="#10182b" fill-opacity="0.92" stroke="#243352" stroke-width="1.2"/>
      <rect x="640" y="356" width="282" height="4" rx="2" fill="#c084fc"/>
      <text x="660" y="392" font-family="'JetBrains Mono',monospace" font-size="12.5" font-weight="700" fill="#c084fc" letter-spacing="1.4">03 · PROMPT ENGINE</text>
      <text x="660" y="434" font-family="'Space Grotesk','Segoe UI',sans-serif" font-size="25" font-weight="800" fill="url(#psPromptsGrad)" letter-spacing="-0.5">ERA Prompts</text>
      <text x="660" y="472" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1"><tspan fill="#c084fc" font-weight="700">Mood-based</tspan> system</text>
      <text x="660" y="498" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1">prompts for <tspan fill="#ffffff" font-weight="700">ERA AI</tspan></text>
      <text x="660" y="524" font-family="'Inter',sans-serif" font-size="16" fill="#cbd5e1">with <tspan fill="#fbbf24" font-weight="700">20 preset moods</tspan>.</text>
      <g font-family="'JetBrains Mono',monospace" font-size="12" font-weight="700">
        <rect x="660" y="562" width="128" height="28" rx="7" fill="#231a12" stroke="#f59e0b" stroke-opacity="0.45"/>
        <text x="724" y="580.5" text-anchor="middle" fill="#fdba74">System Prompts</text>
        <rect x="796" y="562" width="76" height="28" rx="7" fill="#191b33" stroke="#818cf8" stroke-opacity="0.48"/>
        <text x="834" y="580.5" text-anchor="middle" fill="#c7d2fe">ERA AI</text>
      </g>
    </g>
  </g>

  <rect x="0.75" y="0.75" width="958.5" height="654.5" rx="23.25" stroke="url(#psOuterBorder)" stroke-width="1.5"/>
</svg>`;
}
