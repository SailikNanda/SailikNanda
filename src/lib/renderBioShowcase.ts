import { escapeXml } from './renderCollectorCard';
import { buildLuxuryFontFaceCss } from './luxuryFontsData';

export type LuxuryFinishId = 'neon-cyan' | 'neon-violet' | 'neon-rose' | 'neon-emerald';

export interface LuxuryFinishPalette {
  id: LuxuryFinishId;
  label: string;
  description: string;
  /** Primary solid neon tube color */
  neon: string;
  /** White-hot incandescent inner core of glowing neon text */
  neonCore: string;
  /** Bright readable solid highlight accent */
  neonSoft: string;
  /** Single-hue solid 3D extrusion stack (back -> front) */
  extrudeStops: [string, string, string, string, string];
  /** Solid obsidian wall background (no multi-color gradients) */
  bg: string;
  /** Solid dark architectural slab face */
  slabFace: string;
  /** Solid 3D right extrusion plane */
  slabSide: string;
  /** Solid 3D bottom extrusion plane */
  slabBottom: string;
  /** Readable muted caption on dark obsidian */
  mutedCaption: string;
  /** High-contrast body copy */
  bodyText: string;
}

export const LUXURY_FINISHES: Record<LuxuryFinishId, LuxuryFinishPalette> = {
  'neon-cyan': {
    id: 'neon-cyan',
    label: 'Electric Cyan Neon',
    description: 'Single-color electric cyan 3D neon tubes with crisp white-hot filament cores.',
    neon: '#00f0ff',
    neonCore: '#e6feff',
    neonSoft: '#7cf7ff',
    extrudeStops: ['#021b29', '#042d42', '#06415e', '#095980', '#0d76a8'],
    bg: '#04070f',
    slabFace: '#080e1c',
    slabSide: '#041626',
    slabBottom: '#020b14',
    mutedCaption: '#b8d7e8',
    bodyText: '#e6f4fc',
  },
  'neon-violet': {
    id: 'neon-violet',
    label: 'Ultraviolet Neon',
    description: 'Single-color ultraviolet 3D neon lighting with deep solid amethyst extrusion.',
    neon: '#c062ff',
    neonCore: '#f7ebff',
    neonSoft: '#dfa8ff',
    extrudeStops: ['#1c072e', '#2f0d4d', '#451470', '#5e1d96', '#7b28c2'],
    bg: '#06040d',
    slabFace: '#0d0819',
    slabSide: '#180c2b',
    slabBottom: '#0c0517',
    mutedCaption: '#cfc0e6',
    bodyText: '#f0e9fa',
  },
  'neon-rose': {
    id: 'neon-rose',
    label: 'Hyper Pink Neon',
    description: 'Single-color hot neon rose 3D lettering glowing over pitch obsidian.',
    neon: '#ff2e97',
    neonCore: '#ffe8f4',
    neonSoft: '#ff8cc5',
    extrudeStops: ['#2e0518', '#4d0a29', '#70103d', '#961753', '#bf1f6b'],
    bg: '#0b0408',
    slabFace: '#160812',
    slabSide: '#260b1d',
    slabBottom: '#14050f',
    mutedCaption: '#e6bfd4',
    bodyText: '#fae8f2',
  },
  'neon-emerald': {
    id: 'neon-emerald',
    label: 'Matrix Emerald Neon',
    description: 'Single-color vivid emerald 3D neon tubes with razor-sharp mint glow.',
    neon: '#00ff8c',
    neonCore: '#e8fff4',
    neonSoft: '#7affc2',
    extrudeStops: ['#022414', '#043d23', '#075933', '#0a7a46', '#0e9e5c'],
    bg: '#030a07',
    slabFace: '#07140f',
    slabSide: '#0a2419',
    slabBottom: '#04120c',
    mutedCaption: '#b5decb',
    bodyText: '#e6faf0',
  },
};

export interface BioShowcaseConfig {
  name: string;
  tagline: string;
  statusPill: string;
  education: string;
  building: string;
  focus: string;
  location: string;
  animated: boolean;
  finish?: LuxuryFinishId;
}

export const DEFAULT_BIO_SHOWCASE_CONFIG: BioShowcaseConfig = {
  name: 'Sailik Nanda',
  tagline: 'B.Tech Student · AI Agent Builder · West Bengal, India',
  statusPill: 'ERA · ACTIVE',
  education: 'B.Tech, MAKAUT — Information Technology',
  building: 'ERA — Jarvis-inspired personal AI Agent',
  focus: 'AI Agents & Voice-Based Interaction',
  location: 'West Bengal, India',
  animated: true,
  finish: 'neon-cyan',
};

export interface LuxuryShowcaseOptions {
  animated?: boolean;
  finish?: LuxuryFinishId;
}

export function resolveLuxuryFinish(finish?: LuxuryFinishId): LuxuryFinishPalette {
  if (finish && finish in LUXURY_FINISHES) {
    return LUXURY_FINISHES[finish];
  }
  return LUXURY_FINISHES['neon-cyan'];
}

/**
 * Shared SVG <filter> definitions for authentic single-color neon lighting.
 */
function buildNeonFilters(prefix: string): string {
  return `
    <filter id="${prefix}NeonWide" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1040" height="800">
      <feGaussianBlur stdDeviation="8" result="wideBlur"/>
    </filter>
    <filter id="${prefix}NeonTight" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1040" height="800">
      <feGaussianBlur stdDeviation="2.4" result="tightBlur"/>
      <feMerge>
        <feMergeNode in="tightBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <filter id="${prefix}NeonSubtle" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1040" height="800">
      <feGaussianBlur stdDeviation="1.8" result="softBlur"/>
      <feMerge>
        <feMergeNode in="softBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>`;
}

/**
 * Renders single-color 3D sculpted luxury display serif text (Cinzel / LuxuryDisplay)
 * with physical solid-color 3D extrusion and authentic dual-layer glowing neon light.
 * Zero color gradients — pure single-hue neon illumination + crisp white-hot core.
 */
export function render3DExtrudedTitle(opts: {
  text: string;
  x: number;
  y: number;
  fontSize: number;
  letterSpacing: number;
  depth?: number;
  stepX?: number;
  stepY?: number;
  neonColor: string;
  coreColor: string;
  extrudeStops: readonly string[];
  wideGlowFilterId: string;
  tightGlowFilterId: string;
  pulseClassName?: string;
  textAnchor?: 'start' | 'middle' | 'end';
  className?: string;
  strokeWidth?: number;
}): string {
  const depth = Math.max(2, Math.min(opts.depth ?? 5, opts.extrudeStops.length));
  const stepX = opts.stepX ?? 0.52;
  const stepY = opts.stepY ?? 1.02;
  const rimWidth = opts.strokeWidth ?? (opts.fontSize >= 30 ? 0.95 : 0.7);
  const anchorAttr = opts.textAnchor ? ` text-anchor="${opts.textAnchor}"` : '';
  const fontAttrs = `font-family="'LuxuryDisplay','Cinzel','Bodoni Moda','Georgia',serif" font-size="${opts.fontSize}" font-weight="700" letter-spacing="${opts.letterSpacing}"${anchorAttr}`;

  const layers: string[] = [];

  // 1. Atmospheric wide single-color neon light spill onto the dark wall
  const pulseCls = opts.pulseClassName ? ` class="${opts.pulseClassName}"` : '';
  layers.push(
    `<text${pulseCls} x="${opts.x}" y="${opts.y}" ${fontAttrs} fill="${opts.neonColor}" stroke="${opts.neonColor}" stroke-width="${(rimWidth * 3.2).toFixed(2)}" opacity="0.68" filter="url(#${opts.wideGlowFilterId})">${opts.text}</text>`
  );

  // 2. Solid single-hue physical 3D extrusion stack (back -> front)
  for (let i = depth; i >= 1; i--) {
    const dx = (opts.x + i * stepX).toFixed(2);
    const dy = (opts.y + i * stepY).toFixed(2);
    const colorIdx = Math.min(
      opts.extrudeStops.length - 1,
      Math.max(0, Math.round(((depth - i) / Math.max(1, depth - 1)) * (opts.extrudeStops.length - 1)))
    );
    layers.push(
      `<text x="${dx}" y="${dy}" ${fontAttrs} fill="${opts.extrudeStops[colorIdx]}">${opts.text}</text>`
    );
  }

  // 3. Tight electric neon tube glow halo directly hugging the front edges
  layers.push(
    `<text x="${opts.x}" y="${opts.y}" ${fontAttrs} fill="${opts.neonColor}" stroke="${opts.neonColor}" stroke-width="${(rimWidth * 1.9).toFixed(2)}" opacity="0.92" filter="url(#${opts.tightGlowFilterId})">${opts.text}</text>`
  );

  // 4. Razor-sharp illuminated neon filament face (white-hot center + vivid single-color neon rim)
  layers.push(
    `<text x="${opts.x}" y="${opts.y}" ${fontAttrs} fill="${opts.coreColor}" stroke="${opts.neonColor}" stroke-width="${rimWidth.toFixed(2)}" paint-order="stroke fill">${opts.text}</text>`
  );

  const clsAttr = opts.className ? ` class="${opts.className}"` : '';
  return `<g${clsAttr}>${layers.join('')}</g>`;
}

/**
 * Renders calligraphic Parisienne script as a glowing single-color neon tube.
 */
function renderNeonScript(opts: {
  text: string;
  x: number;
  y: number;
  fontSize: number;
  neonColor: string;
  coreColor: string;
  tightGlowFilterId: string;
  textAnchor?: 'start' | 'middle' | 'end';
  className?: string;
}): string {
  const anchorAttr = opts.textAnchor ? ` text-anchor="${opts.textAnchor}"` : '';
  const fontAttrs = `font-family="'LuxuryScript','Parisienne',cursive" font-size="${opts.fontSize}" letter-spacing="0.4"${anchorAttr}`;
  const clsAttr = opts.className ? ` class="${opts.className}"` : '';
  return `<g${clsAttr}>
    <text x="${opts.x}" y="${opts.y}" ${fontAttrs} fill="${opts.neonColor}" stroke="${opts.neonColor}" stroke-width="1.6" opacity="0.72" filter="url(#${opts.tightGlowFilterId})">${opts.text}</text>
    <text x="${opts.x}" y="${opts.y}" ${fontAttrs} fill="${opts.coreColor}" stroke="${opts.neonColor}" stroke-width="0.45" paint-order="stroke fill">${opts.text}</text>
  </g>`;
}

/**
 * Renders a solid dark 3D architectural slab with single-color extruded depth planes
 * and a glowing top neon light tube (zero color gradients).
 */
function render3DNeonSlab(opts: {
  x: number;
  y: number;
  width: number;
  height: number;
  depth?: number;
  rx?: number;
  p: LuxuryFinishPalette;
  glowFilterId: string;
}): string {
  const { x, y, width: w, height: h, p } = opts;
  const d = opts.depth ?? 6;
  const rx = opts.rx ?? 14;
  const x2 = x + w;
  const y2 = y + h;

  const shadow = `<rect x="${x + d + 2}" y="${y + d + 4}" width="${w}" height="${h}" rx="${rx}" fill="#010205" fill-opacity="0.72"/>`;

  const bottomFace = `<path d="M ${x + rx} ${y2} L ${x2 - rx} ${y2} Q ${x2} ${y2} ${x2} ${y2 - rx} L ${x2 + d} ${y2 - rx + d} Q ${x2 + d} ${y2 + d} ${x2 - rx + d} ${y2 + d} L ${x + rx + d} ${y2 + d} Q ${x + d} ${y2 + d} ${x + rx} ${y2} Z" fill="${p.slabBottom}" stroke="${p.neon}" stroke-opacity="0.34" stroke-width="0.9"/>`;

  const sideFace = `<path d="M ${x2} ${y + rx} L ${x2 + d} ${y + rx + d} L ${x2 + d} ${y2 - rx + d} L ${x2} ${y2 - rx} Z" fill="${p.slabSide}" stroke="${p.neon}" stroke-opacity="0.42" stroke-width="0.9"/>`;

  const face = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${p.slabFace}" stroke="${p.neon}" stroke-opacity="0.42" stroke-width="1.2"/>`;

  // Top glowing neon light tube across the slab ridge
  const neonTube = `<line x1="${x + rx + 6}" y1="${y + 1.25}" x2="${x2 - rx - 6}" y2="${y + 1.25}" stroke="${p.neon}" stroke-width="2" stroke-linecap="round" filter="url(#${opts.glowFilterId})"/>
  <line x1="${x + rx + 10}" y1="${y + 1.25}" x2="${x2 - rx - 10}" y2="${y + 1.25}" stroke="${p.neonCore}" stroke-opacity="0.88" stroke-width="0.75" stroke-linecap="round"/>`;

  return `${shadow}${bottomFace}${sideFace}${face}${neonTube}`;
}

/**
 * Single-color neon double-hairline editorial frame + glowing corner diamond pins.
 */
function renderLuxuryNeonFrame(width: number, height: number, p: LuxuryFinishPalette, glowFilterId: string): string {
  const m = 11;
  const f = 18;
  return `
  <rect x="1.2" y="1.2" width="${width - 2.4}" height="${height - 2.4}" rx="23" stroke="${p.neon}" stroke-opacity="0.68" stroke-width="1.5" filter="url(#${glowFilterId})"/>
  <rect x="${m}" y="${m}" width="${width - m * 2}" height="${height - m * 2}" rx="15" stroke="${p.neon}" stroke-opacity="0.28" stroke-width="0.9"/>
  <g stroke="${p.neon}" stroke-opacity="0.85" stroke-width="1.2" fill="none">
    <path d="M ${m + 14} ${m + 2} L ${m + 14} ${m + f} M ${m + 2} ${m + 14} L ${m + f} ${m + 14}"/>
    <path d="M ${width - m - 14} ${m + 2} L ${width - m - 14} ${m + f} M ${width - m - 2} ${m + 14} L ${width - m - f} ${m + 14}"/>
    <path d="M ${m + 14} ${height - m - 2} L ${m + 14} ${height - m - f} M ${m + 2} ${height - m - 14} L ${m + f} ${height - m - 14}"/>
    <path d="M ${width - m - 14} ${height - m - 2} L ${width - m - 14} ${height - m - f} M ${width - m - 2} ${height - m - 14} L ${width - m - f} ${height - m - 14}"/>
  </g>
  <g fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9" filter="url(#${glowFilterId})">
    <polygon points="${m + 14},${m + 10.5} ${m + 17.5},${m + 14} ${m + 14},${m + 17.5} ${m + 10.5},${m + 14}"/>
    <polygon points="${width - m - 14},${m + 10.5} ${width - m - 10.5},${m + 14} ${width - m - 14},${m + 17.5} ${width - m - 17.5},${m + 14}"/>
    <polygon points="${m + 14},${height - m - 17.5} ${m + 17.5},${height - m - 14} ${m + 14},${height - m - 10.5} ${m + 10.5},${height - m - 14}"/>
    <polygon points="${width - m - 14},${height - m - 17.5} ${width - m - 10.5},${height - m - 14} ${width - m - 14},${height - m - 10.5} ${width - m - 17.5},${height - m - 14}"/>
  </g>`;
}

function render3DPerspectiveStageGrid(width: number, height: number, neonColor: string): string {
  const horizonY = Math.round(height * 0.62);
  const cx = width / 2;
  const rays: string[] = [];
  const spreads = [-760, -540, -350, -180, 0, 180, 350, 540, 760];
  for (const dx of spreads) {
    rays.push(
      `<line x1="${cx + dx * 0.28}" y1="${horizonY}" x2="${cx + dx}" y2="${height}" stroke="${neonColor}" stroke-opacity="0.08" stroke-width="0.8"/>`
    );
  }
  for (const frac of [0.68, 0.76, 0.84, 0.92]) {
    const y = Math.round(height * frac);
    rays.push(
      `<line x1="20" y1="${y}" x2="${width - 20}" y2="${y}" stroke="${neonColor}" stroke-opacity="0.06" stroke-width="0.75"/>`
    );
  }
  return `<g aria-hidden="true">${rays.join('')}</g>`;
}

/**
 * Single-color glowing 3D wireframe octahedral emblem + dual orbital neon rings.
 */
function render3DNeonCrest(opts: {
  cx: number;
  cy: number;
  radius: number;
  p: LuxuryFinishPalette;
  label: string;
  prefix: string;
  glowFilterId: string;
}): string {
  const { cx, cy, radius: r, p, label, prefix, glowFilterId } = opts;
  const innerR = r * 0.56;
  return `
  <g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.neon}" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="4 5"/>
    <g class="${prefix}-orbit-cw" style="transform-origin:${cx}px ${cy}px">
      <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${(r * 0.42).toFixed(1)}" fill="none" stroke="${p.neon}" stroke-opacity="0.78" stroke-width="1.25" filter="url(#${glowFilterId})"/>
      <circle cx="${cx + r}" cy="${cy}" r="2.8" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="1"/>
    </g>
    <g class="${prefix}-orbit-ccw" style="transform-origin:${cx}px ${cy}px">
      <ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.42).toFixed(1)}" ry="${r}" fill="none" stroke="${p.neon}" stroke-opacity="0.52" stroke-width="1.1"/>
      <circle cx="${cx}" cy="${cy - r}" r="2.5" fill="${p.neon}"/>
    </g>
    <g class="${prefix}-gem-float" style="transform-origin:${cx}px ${cy}px">
      <polygon points="${cx},${cy - innerR} ${cx + innerR * 0.72},${cy} ${cx},${cy + innerR * 0.28}" fill="${p.neon}" fill-opacity="0.32"/>
      <polygon points="${cx},${cy - innerR} ${cx - innerR * 0.72},${cy} ${cx},${cy + innerR * 0.28}" fill="${p.neon}" fill-opacity="0.18"/>
      <polygon points="${cx - innerR * 0.72},${cy} ${cx},${cy + innerR * 0.28} ${cx},${cy + innerR}" fill="${p.neon}" fill-opacity="0.12"/>
      <polygon points="${cx + innerR * 0.72},${cy} ${cx},${cy + innerR * 0.28} ${cx},${cy + innerR}" fill="${p.neon}" fill-opacity="0.24"/>
      <polygon points="${cx},${cy - innerR} ${cx + innerR * 0.72},${cy} ${cx},${cy + innerR} ${cx - innerR * 0.72},${cy}" fill="none" stroke="${p.neonCore}" stroke-width="1.15" filter="url(#${glowFilterId})"/>
      <line x1="${cx}" y1="${cy - innerR}" x2="${cx}" y2="${cy + innerR}" stroke="${p.neon}" stroke-opacity="0.85" stroke-width="0.9"/>
      <line x1="${cx - innerR * 0.72}" y1="${cy}" x2="${cx + innerR * 0.72}" y2="${cy}" stroke="${p.neon}" stroke-opacity="0.85" stroke-width="0.9"/>
    </g>
    <text x="${cx}" y="${cy + r + 19}" text-anchor="middle" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11" font-weight="700" fill="${p.neonSoft}" letter-spacing="1.8" filter="url(#${glowFilterId})">${label}</text>
  </g>`;
}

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
    <text x="274" y="76" text-anchor="end" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" fill-opacity="0.34" filter="url(#htGlow)" letter-spacing="-1.2">Hey</text>
    <text x="352" y="76" text-anchor="start" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" fill-opacity="0.34" filter="url(#htGlow)" letter-spacing="-1.2">I'm ${safeName}</text>

    <text x="274" y="76" text-anchor="end" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" letter-spacing="-1.2">Hey</text>
    <text x="352" y="76" text-anchor="start" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" letter-spacing="-1.2">I'm ${safeName}</text>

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

  <rect x="150" y="96" width="660" height="3.5" rx="1.75" fill="url(#htUnderlineGrad)"/>

  <text class="ht-sub" x="480" y="128" text-anchor="middle" font-family="'JetBrains Mono','Fira Code',ui-monospace,monospace" font-size="16" font-weight="700" letter-spacing="1.4">
    <tspan fill="#36d1dc">B.TECH · MAKAUT (IT)</tspan>
    <tspan fill="#475569">  ✦  </tspan>
    <tspan fill="#c084fc">AI AGENT BUILDER</tspan>
    <tspan fill="#475569">  ✦  </tspan>
    <tspan fill="#fbbf24">CREATOR OF ERA</tspan>
  </text>
</svg>`;
}

/**
 * 01. Single-Color 3D Illuminated Neon About Card (`about-bio.svg`)
 * Zero color gradients — sculpted solid 3D Cinzel lettering & Parisienne script glowing with pure neon light.
 */
export function renderAboutBioSvg(config: BioShowcaseConfig = DEFAULT_BIO_SHOWCASE_CONFIG): string {
  const rawName = (config.name || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.name;
  const name = escapeXml(rawName);
  const titleText = escapeXml(`ABOUT ${rawName.toUpperCase()}`);
  const titleFontSize = rawName.length > 16 ? 34 : rawName.length > 13 ? 38 : 42;
  const tagline = escapeXml((config.tagline || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.tagline);
  const statusPill = escapeXml(
    ((config.statusPill || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.statusPill).toUpperCase()
  );
  const education = escapeXml((config.education || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.education);
  const building = escapeXml((config.building || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.building);
  const focus = escapeXml((config.focus || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.focus);
  const location = escapeXml((config.location || '').trim() || DEFAULT_BIO_SHOWCASE_CONFIG.location);

  const p = resolveLuxuryFinish(config.finish);
  const fontCss = buildLuxuryFontFaceCss();

  const sparkAnim = config.animated
    ? `<animate attributeName="cx" values="56;898;56" dur="5.4s" repeatCount="indefinite"/>`
    : '';

  const animRules = config.animated
    ? `
    .ab-3d-title { animation: ab3dFloat 5.2s ease-in-out infinite; }
    @keyframes ab3dFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    .ab-neon-pulse { animation: abNeonPulse 3.4s ease-in-out infinite; }
    @keyframes abNeonPulse {
      0%, 100% { opacity: 0.48; }
      50% { opacity: 0.92; }
    }
    .ab-script-glow { animation: abScriptBreath 4.2s ease-in-out infinite; }
    @keyframes abScriptBreath {
      0%, 100% { opacity: 0.88; transform: translateX(0px); }
      50% { opacity: 1; transform: translateX(3px); }
    }
    .ab-slab-1 { animation: abSlabFloat 5.0s ease-in-out 0s infinite; }
    .ab-slab-2 { animation: abSlabFloat 5.0s ease-in-out 0.65s infinite; }
    .ab-slab-3 { animation: abSlabFloat 5.0s ease-in-out 1.3s infinite; }
    .ab-slab-4 { animation: abSlabFloat 5.0s ease-in-out 1.95s infinite; }
    @keyframes abSlabFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    .ab-line { animation: abLineGlide 5.2s ease-in-out infinite; }
    .ab-line-1 { animation-delay: 0s; }
    .ab-line-2 { animation-delay: 0.48s; }
    .ab-line-3 { animation-delay: 0.96s; }
    .ab-line-4 { animation-delay: 1.44s; }
    .ab-line-5 { animation-delay: 1.92s; }
    @keyframes abLineGlide {
      0%, 100% { transform: translateX(0px); }
      50% { transform: translateX(5px); }
    }
    .ab-orbit-cw { animation: abSpinCw 16s linear infinite; }
    .ab-orbit-ccw { animation: abSpinCcw 22s linear infinite; }
    .ab-gem-float { animation: abGemBob 3.8s ease-in-out infinite; }
    @keyframes abSpinCw {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes abSpinCcw {
      from { transform: rotate(360deg); }
      to { transform: rotate(0deg); }
    }
    @keyframes abGemBob {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-3px) scale(1.06); }
    }
    @media (prefers-reduced-motion: reduce) {
      .ab-3d-title, .ab-neon-pulse, .ab-script-glow, .ab-slab-1, .ab-slab-2, .ab-slab-3, .ab-slab-4,
      .ab-line, .ab-orbit-cw, .ab-orbit-ccw, .ab-gem-float { animation: none !important; }
    }`
    : '';

  const title3D = render3DExtrudedTitle({
    text: titleText,
    x: 42,
    y: 112,
    fontSize: titleFontSize,
    letterSpacing: 2.2,
    depth: 5,
    stepX: 0.52,
    stepY: 1.02,
    neonColor: p.neon,
    coreColor: p.neonCore,
    extrudeStops: p.extrudeStops,
    wideGlowFilterId: 'abNeonWide',
    tightGlowFilterId: 'abNeonTight',
    pulseClassName: config.animated ? 'ab-neon-pulse' : undefined,
    className: 'ab-3d-title',
  });

  const statSlabs = [
    { x: 42, y: 176, label: 'EDUCATION', value: education, cls: 'ab-slab-1' },
    { x: 492, y: 176, label: 'BUILDING', value: building, cls: 'ab-slab-2' },
    { x: 42, y: 278, label: 'FOCUS', value: focus, cls: 'ab-slab-3' },
    { x: 492, y: 278, label: 'BASED IN', value: location, cls: 'ab-slab-4' },
  ];

  const slabsSvg = statSlabs
    .map(
      (s) => `
    <g class="${s.cls}">
      ${render3DNeonSlab({
        x: s.x,
        y: s.y,
        width: 420,
        height: 82,
        depth: 6,
        rx: 13,
        p,
        glowFilterId: 'abNeonSubtle',
      })}
      <polygon points="${s.x + 22},${s.y + 23} ${s.x + 26.5},${s.y + 27.5} ${s.x + 22},${s.y + 32} ${s.x + 17.5},${s.y + 27.5}" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9" filter="url(#abNeonSubtle)"/>
      <text x="${s.x + 36}" y="${s.y + 32}" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="${p.neon}" letter-spacing="1.8">${s.label}</text>
      <text x="${s.x + 22}" y="${s.y + 62}" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="17" font-weight="600" fill="#ffffff" letter-spacing="-0.1">${s.value}</text>
    </g>`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="672" viewBox="0 0 960 672" fill="none" role="img" aria-label="About ${name} — 3D Neon Animated Profile Showcase">
  <style>${fontCss}${animRules}</style>
  <defs>
    <clipPath id="abOuterClip"><rect x="0" y="0" width="960" height="672" rx="24"/></clipPath>
    <radialGradient id="abWallGlow" cx="310" cy="96" r="420" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.neon}" stop-opacity="0.13"/>
      <stop offset="100%" stop-color="${p.neon}" stop-opacity="0"/>
    </radialGradient>
    ${buildNeonFilters('ab')}
  </defs>

  <g clip-path="url(#abOuterClip)">
    <rect x="0" y="0" width="960" height="672" fill="${p.bg}"/>
    <rect x="0" y="0" width="960" height="672" fill="url(#abWallGlow)"/>
    ${render3DPerspectiveStageGrid(960, 672, p.neon)}

    <!-- Glowing Calligraphic Neon Script Eyebrow -->
    <g class="ab-script-glow">
      ${renderNeonScript({
        text: 'The Story Behind',
        x: 44,
        y: 60,
        fontSize: 29,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'abNeonTight',
      })}
      <line x1="262" y1="52" x2="380" y2="52" stroke="${p.neon}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#abNeonSubtle)"/>
      <polygon points="386,48.5 390,52 386,55.5 382,52" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.8" filter="url(#abNeonSubtle)"/>
    </g>

    <!-- Single-Color 3D Extruded Illuminated Neon Serif Title -->
    ${title3D}

    <!-- Crisp High-Contrast Subtitle -->
    <text x="44" y="149" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="500" fill="${p.mutedCaption}" letter-spacing="0.4">${tagline}</text>

    <!-- Rotating 3D Wireframe Neon Crest -->
    ${render3DNeonCrest({
      cx: 858,
      cy: 86,
      radius: 34,
      p,
      label: statusPill,
      prefix: 'ab',
      glowFilterId: 'abNeonSubtle',
    })}

    <!-- 2x2 Sculpted 3D Neon Stat Plaques -->
    ${slabsSvg}

    <!-- Glowing Single-Color Neon Light Bar Divider -->
    <line x1="42" y1="384" x2="912" y2="384" stroke="${p.neon}" stroke-opacity="0.62" stroke-width="1.5" filter="url(#abNeonSubtle)"/>
    <circle cx="477" cy="384" r="3.4" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="1.2" filter="url(#abNeonTight)">
      ${sparkAnim}
    </circle>

    <!-- Recessed 3D Neon Editorial Bio Panel -->
    ${render3DNeonSlab({
      x: 42,
      y: 404,
      width: 870,
      height: 226,
      depth: 7,
      rx: 16,
      p,
      glowFilterId: 'abNeonSubtle',
    })}

    <!-- 5 Crystal-Clear Smoothly Gliding Bio Statements -->
    <g font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="17" font-weight="500">
      <g class="ab-line ab-line-1">
        <polygon points="74,436 79,441 74,446 69,441" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9" filter="url(#abNeonSubtle)"/>
        <text x="94" y="447" fill="${p.bodyText}">B.Tech Student (<tspan fill="${p.neonSoft}" font-weight="700">MAKAUT</tspan>), specializing in <tspan fill="#ffffff" font-weight="700">Information Technology</tspan></text>
      </g>

      <g class="ab-line ab-line-2">
        <polygon points="74,478 79,483 74,488 69,483" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9" filter="url(#abNeonSubtle)"/>
        <text x="94" y="489" fill="${p.bodyText}">Architecting <tspan fill="${p.neonSoft}" font-weight="700">ERA</tspan> — a <tspan fill="#ffffff" font-weight="700">personal AI agent</tspan> with voice &amp; autonomous tools</text>
      </g>

      <g class="ab-line ab-line-3">
        <polygon points="74,520 79,525 74,530 69,525" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9" filter="url(#abNeonSubtle)"/>
        <text x="94" y="531" fill="${p.bodyText}">Exploring <tspan fill="${p.neonSoft}" font-weight="700">AI Models</tspan>, <tspan fill="${p.neonSoft}" font-weight="700">AI Configuration</tspan> &amp; <tspan fill="#ffffff" font-weight="700">voice-first workflows</tspan></text>
      </g>

      <g class="ab-line ab-line-4">
        <polygon points="74,562 79,567 74,572 69,567" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9" filter="url(#abNeonSubtle)"/>
        <text x="94" y="573" fill="${p.bodyText}">Based in <tspan fill="${p.neonSoft}" font-weight="700">West Bengal, India</tspan> — <tspan fill="#ffffff" font-weight="700">coding dreams into digital life</tspan></text>
      </g>

      <g class="ab-line ab-line-5">
        <polygon points="74,604 79,609 74,614 69,609" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9" filter="url(#abNeonSubtle)"/>
        <text x="94" y="615" fill="${p.bodyText}">Maintaining <tspan fill="${p.neonSoft}" font-weight="700">Finera</tspan>, <tspan fill="${p.neonSoft}" font-weight="700">Aurora VidGrab</tspan> &amp; <tspan fill="${p.neonSoft}" font-weight="700">ERA System Prompts</tspan></text>
      </g>
    </g>
  </g>

  ${renderLuxuryNeonFrame(960, 672, p, 'abNeonSubtle')}
</svg>`;
}

/**
 * 02. Single-Color 3D Illuminated Neon Featured & Public Projects Card (`projects-showcase.svg`)
 * Zero gradients — unified solid neon glow on 3D sculpted Cinzel headers, ERA stage, and 3 monoliths.
 */
export function renderProjectsShowcaseSvg(
  animatedOrOptions: boolean | LuxuryShowcaseOptions = true
): string {
  const opts: LuxuryShowcaseOptions =
    typeof animatedOrOptions === 'boolean' ? { animated: animatedOrOptions } : animatedOrOptions;
  const animated = opts.animated !== false;
  const p = resolveLuxuryFinish(opts.finish);
  const fontCss = buildLuxuryFontFaceCss();

  const animRules = animated
    ? `
    .ps-3d-title { animation: ps3dFloat 5.4s ease-in-out infinite; }
    @keyframes ps3dFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    .ps-neon-pulse { animation: psNeonPulse 3.6s ease-in-out infinite; }
    @keyframes psNeonPulse {
      0%, 100% { opacity: 0.48; }
      50% { opacity: 0.92; }
    }
    .ps-era-stage { animation: psStageBreath 6s ease-in-out infinite; }
    @keyframes psStageBreath {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-3px); }
    }
    .ps-card-float-1 { animation: psFloat 4.8s ease-in-out 0s infinite; }
    .ps-card-float-2 { animation: psFloat 4.8s ease-in-out 0.8s infinite; }
    .ps-card-float-3 { animation: psFloat 4.8s ease-in-out 1.6s infinite; }
    @keyframes psFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-5.5px); }
    }
    .ps-orbit-cw { animation: psSpinCw 15s linear infinite; }
    .ps-orbit-ccw { animation: psSpinCcw 21s linear infinite; }
    .ps-gem-float { animation: psGemBob 3.6s ease-in-out infinite; }
    .ps-core-spin { animation: psSpinCw 18s linear infinite; }
    .ps-core-ring { animation: psSpinCcw 12s linear infinite; }
    @keyframes psSpinCw {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes psSpinCcw {
      from { transform: rotate(360deg); }
      to { transform: rotate(0deg); }
    }
    @keyframes psGemBob {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-3.5px) scale(1.06); }
    }
    @media (prefers-reduced-motion: reduce) {
      .ps-3d-title, .ps-neon-pulse, .ps-era-stage, .ps-card-float-1, .ps-card-float-2, .ps-card-float-3,
      .ps-orbit-cw, .ps-orbit-ccw, .ps-gem-float, .ps-core-spin, .ps-core-ring { animation: none !important; }
    }`
    : '';

  const mainTitle3D = render3DExtrudedTitle({
    text: 'FEATURED &amp; PUBLIC PROJECTS',
    x: 42,
    y: 108,
    fontSize: 36,
    letterSpacing: 1.8,
    depth: 5,
    stepX: 0.48,
    stepY: 0.96,
    neonColor: p.neon,
    coreColor: p.neonCore,
    extrudeStops: p.extrudeStops,
    wideGlowFilterId: 'psNeonWide',
    tightGlowFilterId: 'psNeonTight',
    pulseClassName: animated ? 'ps-neon-pulse' : undefined,
    className: 'ps-3d-title',
  });

  const eraTitle3D = render3DExtrudedTitle({
    text: 'ERA : PERSONAL AI AGENT',
    x: 68,
    y: 254,
    fontSize: 32,
    letterSpacing: 1.5,
    depth: 4,
    stepX: 0.44,
    stepY: 0.88,
    neonColor: p.neon,
    coreColor: p.neonCore,
    extrudeStops: p.extrudeStops,
    wideGlowFilterId: 'psNeonWide',
    tightGlowFilterId: 'psNeonTight',
    pulseClassName: animated ? 'ps-neon-pulse' : undefined,
  });

  const fineraTitle3D = render3DExtrudedTitle({
    text: 'FINERA',
    x: 64,
    y: 496,
    fontSize: 25,
    letterSpacing: 1.8,
    depth: 3,
    stepX: 0.4,
    stepY: 0.82,
    neonColor: p.neon,
    coreColor: p.neonCore,
    extrudeStops: p.extrudeStops,
    wideGlowFilterId: 'psNeonWide',
    tightGlowFilterId: 'psNeonTight',
  });

  const auroraTitle3D = render3DExtrudedTitle({
    text: 'AURORA VIDGRAB',
    x: 364,
    y: 496,
    fontSize: 21,
    letterSpacing: 1.1,
    depth: 3,
    stepX: 0.38,
    stepY: 0.78,
    neonColor: p.neon,
    coreColor: p.neonCore,
    extrudeStops: p.extrudeStops,
    wideGlowFilterId: 'psNeonWide',
    tightGlowFilterId: 'psNeonTight',
  });

  const promptsTitle3D = render3DExtrudedTitle({
    text: 'ERA PROMPTS',
    x: 664,
    y: 496,
    fontSize: 23,
    letterSpacing: 1.4,
    depth: 3,
    stepX: 0.4,
    stepY: 0.82,
    neonColor: p.neon,
    coreColor: p.neonCore,
    extrudeStops: p.extrudeStops,
    wideGlowFilterId: 'psNeonWide',
    tightGlowFilterId: 'psNeonTight',
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="712" viewBox="0 0 960 712" fill="none" role="img" aria-label="Featured Project ERA and Public Projects — 3D Neon Animated Showcase">
  <style>${fontCss}${animRules}</style>
  <defs>
    <clipPath id="psClip"><rect x="0" y="0" width="960" height="712" rx="24"/></clipPath>
    <radialGradient id="psWallGlow" cx="320" cy="110" r="440" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.neon}" stop-opacity="0.13"/>
      <stop offset="100%" stop-color="${p.neon}" stop-opacity="0"/>
    </radialGradient>
    ${buildNeonFilters('ps')}
  </defs>

  <g clip-path="url(#psClip)">
    <rect x="0" y="0" width="960" height="712" fill="${p.bg}"/>
    <rect x="0" y="0" width="960" height="712" fill="url(#psWallGlow)"/>
    ${render3DPerspectiveStageGrid(960, 712, p.neon)}

    <!-- Glowing Calligraphic Script Eyebrow -->
    <g>
      ${renderNeonScript({
        text: 'Curated Works',
        x: 44,
        y: 56,
        fontSize: 29,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'psNeonTight',
      })}
      <line x1="226" y1="48" x2="354" y2="48" stroke="${p.neon}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#psNeonSubtle)"/>
      <polygon points="360,44.5 364,48 360,51.5 356,48" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.8" filter="url(#psNeonSubtle)"/>
    </g>

    <!-- Single-Color 3D Extruded Illuminated Neon Header -->
    ${mainTitle3D}

    <!-- Crisp Readable Subtitle -->
    <text x="44" y="143" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="500" fill="${p.mutedCaption}" letter-spacing="0.4">Flagship AI Architecture · Three Open-Source Repositories</text>

    <!-- Right Rotating 3D Wireframe Neon Crest -->
    ${render3DNeonCrest({
      cx: 866,
      cy: 84,
      radius: 32,
      p,
      label: '04 WORKS',
      prefix: 'ps',
      glowFilterId: 'psNeonSubtle',
    })}

    <!-- Flagship 3D Neon Stage: ERA -->
    <g class="ps-era-stage">
      ${render3DNeonSlab({
        x: 42,
        y: 168,
        width: 870,
        height: 222,
        depth: 7,
        rx: 16,
        p,
        glowFilterId: 'psNeonSubtle',
      })}

      ${renderNeonScript({
        text: 'Flagship Creation',
        x: 68,
        y: 205,
        fontSize: 25,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'psNeonSubtle',
      })}
      <line x1="248" y1="198" x2="342" y2="198" stroke="${p.neon}" stroke-opacity="0.58" stroke-width="1"/>
      <text x="720" y="202" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="${p.neon}" letter-spacing="1.6" filter="url(#psNeonSubtle)">ACTIVE · VOICE-BASED AI</text>

      <!-- 3D Neon Extruded ERA Title -->
      ${eraTitle3D}

      <!-- High-Contrast Readable Copy -->
      <text x="68" y="294" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="16.5" font-weight="500" fill="${p.bodyText}">A long-term <tspan fill="${p.neonSoft}" font-weight="700">Jarvis-inspired</tspan> AI Agent built for <tspan fill="#ffffff" font-weight="700">voice interaction</tspan> &amp; <tspan fill="${p.neonSoft}" font-weight="700">agentic execution</tspan>.</text>
      <text x="68" y="321" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="400" fill="${p.mutedCaption}">Autonomous ecosystem: email, documents, presentations, image synthesis &amp; object detection.</text>

      <line x1="68" y1="341" x2="720" y2="341" stroke="${p.neon}" stroke-opacity="0.34" stroke-width="1"/>
      <text x="68" y="367" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12.5" font-weight="700" fill="${p.neonSoft}" letter-spacing="1.2">Node.js  ·  Electron  ·  TypeScript  ·  LLM  ·  Voice AI</text>

      <!-- 3D Rotating Isometric Neon Neural Core -->
      <g>
        <circle cx="822" cy="279" r="56" fill="none" stroke="${p.neon}" stroke-opacity="0.22" stroke-width="1"/>
        <g class="ps-core-spin" style="transform-origin:822px 279px">
          <polygon points="822,231 863,255 863,303 822,327 781,303 781,255" fill="none" stroke="${p.neon}" stroke-opacity="0.82" stroke-width="1.35" filter="url(#psNeonSubtle)"/>
          <line x1="822" y1="231" x2="822" y2="279" stroke="${p.neon}" stroke-opacity="0.55" stroke-width="0.95"/>
          <line x1="863" y1="255" x2="822" y2="279" stroke="${p.neon}" stroke-opacity="0.55" stroke-width="0.95"/>
          <line x1="781" y1="255" x2="822" y2="279" stroke="${p.neon}" stroke-opacity="0.55" stroke-width="0.95"/>
          <line x1="822" y1="327" x2="822" y2="279" stroke="${p.neon}" stroke-opacity="0.55" stroke-width="0.95"/>
        </g>
        <g class="ps-core-ring" style="transform-origin:822px 279px">
          <ellipse cx="822" cy="279" rx="50" ry="20" fill="none" stroke="${p.neon}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#psNeonSubtle)"/>
          <circle cx="872" cy="279" r="3" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.9"/>
          <circle cx="772" cy="279" r="2.5" fill="${p.neon}"/>
        </g>
        <polygon points="822,261 838,279 822,297 806,279" fill="${p.bg}" stroke="${p.neonCore}" stroke-width="1.2" filter="url(#psNeonSubtle)"/>
        <text x="822" y="283" text-anchor="middle" font-family="'LuxuryDisplay','Cinzel',serif" font-size="11.5" font-weight="700" fill="${p.neonCore}" letter-spacing="1.4">ERA</text>
      </g>
    </g>

    <!-- 3 Floating Single-Color 3D Neon Project Monoliths -->
    <!-- 01. Finera -->
    <g class="ps-card-float-1">
      ${render3DNeonSlab({
        x: 42,
        y: 416,
        width: 276,
        height: 252,
        depth: 6,
        rx: 15,
        p,
        glowFilterId: 'psNeonSubtle',
      })}
      ${renderNeonScript({
        text: 'No. 01',
        x: 64,
        y: 454,
        fontSize: 24,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'psNeonSubtle',
      })}
      <text x="296" y="451" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11.5" font-weight="700" fill="${p.neon}" letter-spacing="1.4">ANDROID APP</text>
      ${fineraTitle3D}
      <line x1="64" y1="514" x2="294" y2="514" stroke="${p.neon}" stroke-opacity="0.38" stroke-width="1"/>
      <text x="64" y="546" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}">An <tspan fill="${p.neonSoft}" font-weight="700">offline-first</tspan> Android</text>
      <text x="64" y="572" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}">finance tracker built</text>
      <text x="64" y="598" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}">with <tspan fill="#ffffff" font-weight="700">zero backend</tspan>.</text>
      <text x="64" y="644" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="${p.neon}" letter-spacing="0.8">Android · React · Capacitor</text>
    </g>

    <!-- 02. Aurora VidGrab -->
    <g class="ps-card-float-2">
      ${render3DNeonSlab({
        x: 342,
        y: 416,
        width: 276,
        height: 252,
        depth: 6,
        rx: 15,
        p,
        glowFilterId: 'psNeonSubtle',
      })}
      ${renderNeonScript({
        text: 'No. 02',
        x: 364,
        y: 454,
        fontSize: 24,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'psNeonSubtle',
      })}
      <text x="596" y="451" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11.5" font-weight="700" fill="${p.neon}" letter-spacing="1.4">MEDIA UTILITY</text>
      ${auroraTitle3D}
      <line x1="364" y1="514" x2="594" y2="514" stroke="${p.neon}" stroke-opacity="0.38" stroke-width="1"/>
      <text x="364" y="546" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}">A <tspan fill="${p.neonSoft}" font-weight="700">cross-platform</tspan> video</text>
      <text x="364" y="572" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}">&amp; audio downloader for</text>
      <text x="364" y="598" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}"><tspan fill="#ffffff" font-weight="700">1,750+ web sites</tspan>.</text>
      <text x="364" y="644" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="${p.neon}" letter-spacing="0.8">JavaScript · Cross-platform</text>
    </g>

    <!-- 03. ERA System Prompts -->
    <g class="ps-card-float-3">
      ${render3DNeonSlab({
        x: 642,
        y: 416,
        width: 276,
        height: 252,
        depth: 6,
        rx: 15,
        p,
        glowFilterId: 'psNeonSubtle',
      })}
      ${renderNeonScript({
        text: 'No. 03',
        x: 664,
        y: 454,
        fontSize: 24,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'psNeonSubtle',
      })}
      <text x="896" y="451" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11.5" font-weight="700" fill="${p.neon}" letter-spacing="1.4">PROMPT ENGINE</text>
      ${promptsTitle3D}
      <line x1="664" y1="514" x2="894" y2="514" stroke="${p.neon}" stroke-opacity="0.38" stroke-width="1"/>
      <text x="664" y="546" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}"><tspan fill="${p.neonSoft}" font-weight="700">Mood-based</tspan> system</text>
      <text x="664" y="572" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}">prompts for <tspan fill="#ffffff" font-weight="700">ERA AI</tspan></text>
      <text x="664" y="598" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="${p.bodyText}">with <tspan fill="${p.neonSoft}" font-weight="700">20 preset moods</tspan>.</text>
      <text x="664" y="644" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="${p.neon}" letter-spacing="0.8">System Prompts · ERA AI</text>
    </g>
  </g>

  ${renderLuxuryNeonFrame(960, 712, p, 'psNeonSubtle')}
</svg>`;
}

interface SkillMonolithSpec {
  code: string;
  name: string;
  role: string;
}

const CORE_SKILLS: SkillMonolithSpec[] = [
  { code: 'Py', name: 'Python', role: 'Core Language' },
  { code: 'Pt', name: 'PyTorch', role: 'Deep Learning' },
  { code: 'Js', name: 'JavaScript', role: 'Web & Runtime' },
  { code: 'Re', name: 'React', role: 'UI Architecture' },
  { code: 'Nd', name: 'Node.js', role: 'Backend & Agents' },
  { code: 'Gt', name: 'Git', role: 'Version Control' },
  { code: 'Gh', name: 'GitHub', role: 'Open Source' },
  { code: 'Lx', name: 'Linux', role: 'Systems & Shell' },
  { code: 'Vs', name: 'VS Code', role: 'Dev Environment' },
  { code: 'H5', name: 'HTML5', role: 'Semantic Web' },
  { code: 'Cf', name: 'Cloudflare', role: 'Edge & Network' },
  { code: 'Dk', name: 'Docker', role: 'Containers' },
];

/**
 * 03. Single-Color 3D Illuminated Neon Skills & Tech Stack Card (`skills-showcase.svg`)
 * Zero gradients — unified single-color neon glow across the 3D header, 12 wave-levitating skill monoliths, and 3 exploration pedestals.
 */
export function renderSkillsShowcaseSvg(
  animatedOrOptions: boolean | LuxuryShowcaseOptions = true
): string {
  const opts: LuxuryShowcaseOptions =
    typeof animatedOrOptions === 'boolean' ? { animated: animatedOrOptions } : animatedOrOptions;
  const animated = opts.animated !== false;
  const p = resolveLuxuryFinish(opts.finish);
  const fontCss = buildLuxuryFontFaceCss();

  const animRules = animated
    ? `
    .sk-3d-title { animation: sk3dFloat 5.2s ease-in-out infinite; }
    @keyframes sk3dFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    .sk-neon-pulse { animation: skNeonPulse 3.5s ease-in-out infinite; }
    @keyframes skNeonPulse {
      0%, 100% { opacity: 0.48; }
      50% { opacity: 0.92; }
    }
    .sk-monolith { animation: skWaveFloat 4.6s ease-in-out infinite; }
    @keyframes skWaveFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4.5px); }
    }
    .sk-pedestal-1 { animation: skPedFloat 5.2s ease-in-out 0s infinite; }
    .sk-pedestal-2 { animation: skPedFloat 5.2s ease-in-out 0.7s infinite; }
    .sk-pedestal-3 { animation: skPedFloat 5.2s ease-in-out 1.4s infinite; }
    @keyframes skPedFloat {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4.5px); }
    }
    .sk-orbit-cw { animation: skSpinCw 16s linear infinite; }
    .sk-orbit-ccw { animation: skSpinCcw 22s linear infinite; }
    .sk-gem-float { animation: skGemBob 3.8s ease-in-out infinite; }
    @keyframes skSpinCw {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    @keyframes skSpinCcw {
      from { transform: rotate(360deg); }
      to { transform: rotate(0deg); }
    }
    @keyframes skGemBob {
      0%, 100% { transform: translateY(0px) scale(1); }
      50% { transform: translateY(-3px) scale(1.06); }
    }
    @media (prefers-reduced-motion: reduce) {
      .sk-3d-title, .sk-neon-pulse, .sk-monolith, .sk-pedestal-1, .sk-pedestal-2, .sk-pedestal-3,
      .sk-orbit-cw, .sk-orbit-ccw, .sk-gem-float { animation: none !important; }
    }`
    : '';

  const mainTitle3D = render3DExtrudedTitle({
    text: 'SKILLS &amp; TECH STACK',
    x: 42,
    y: 110,
    fontSize: 42,
    letterSpacing: 2.2,
    depth: 5,
    stepX: 0.52,
    stepY: 1.02,
    neonColor: p.neon,
    coreColor: p.neonCore,
    extrudeStops: p.extrudeStops,
    wideGlowFilterId: 'skNeonWide',
    tightGlowFilterId: 'skNeonTight',
    pulseClassName: animated ? 'sk-neon-pulse' : undefined,
    className: 'sk-3d-title',
  });

  const skillTiles = CORE_SKILLS.map((skill, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const x = 42 + col * 222;
    const y = 172 + row * 102;
    const delaySec = (row * 0.32 + col * 0.2).toFixed(2);
    const delayAttr = animated ? ` style="animation-delay:${delaySec}s"` : '';
    const emblemCx = x + 33;
    const emblemCy = y + 41;

    return `
    <g class="sk-monolith"${delayAttr}>
      ${render3DNeonSlab({
        x,
        y,
        width: 204,
        height: 82,
        depth: 6,
        rx: 13,
        p,
        glowFilterId: 'skNeonSubtle',
      })}
      <polygon points="${emblemCx},${emblemCy - 20} ${emblemCx + 17.5},${emblemCy - 10} ${emblemCx + 17.5},${emblemCy + 10} ${emblemCx},${emblemCy + 20} ${emblemCx - 17.5},${emblemCy + 10} ${emblemCx - 17.5},${emblemCy - 10}" fill="${p.neon}" fill-opacity="0.12" stroke="${p.neon}" stroke-opacity="0.92" stroke-width="1.35" filter="url(#skNeonSubtle)"/>
      <text x="${emblemCx}" y="${emblemCy + 5}" text-anchor="middle" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="13" font-weight="700" fill="${p.neonCore}">${escapeXml(skill.code)}</text>
      <text x="${x + 62}" y="${y + 38}" font-family="'LuxuryDisplay','Cinzel','Georgia',serif" font-size="15.5" font-weight="700" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.35" paint-order="stroke fill" letter-spacing="0.8">${escapeXml(skill.name.toUpperCase())}</text>
      <text x="${x + 62}" y="${y + 59}" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="13" font-weight="500" fill="${p.mutedCaption}">${escapeXml(skill.role)}</text>
    </g>`;
  }).join('');

  const exploringSpecs = [
    {
      x: 42,
      index: '01 · RESEARCH',
      title: 'MACHINE LEARNING',
      sub: 'Neural architectures &amp; model workflows',
      cls: 'sk-pedestal-1',
      fontSize: 17.5,
    },
    {
      x: 342,
      index: '02 · SYSTEMS',
      title: 'ARTIFICIAL INTELLIGENCE',
      sub: 'Autonomous reasoning &amp; agentic tools',
      cls: 'sk-pedestal-2',
      fontSize: 15.2,
    },
    {
      x: 642,
      index: '03 · INTERACTION',
      title: 'VOICE-BASED AGENT',
      sub: 'Real-time spoken personal OS',
      cls: 'sk-pedestal-3',
      fontSize: 17.2,
    },
  ];

  const exploringSvg = exploringSpecs
    .map(
      (exp) => `
    <g class="${exp.cls}">
      ${render3DNeonSlab({
        x: exp.x,
        y: 538,
        width: 276,
        height: 112,
        depth: 6,
        rx: 15,
        p,
        glowFilterId: 'skNeonSubtle',
      })}
      <text x="${exp.x + 138}" y="566" text-anchor="middle" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11.5" font-weight="700" fill="${p.neon}" letter-spacing="1.8">${exp.index}</text>
      ${render3DExtrudedTitle({
        text: exp.title,
        x: exp.x + 138,
        y: 599,
        fontSize: exp.fontSize,
        letterSpacing: 1.1,
        depth: 3,
        stepX: 0.36,
        stepY: 0.78,
        neonColor: p.neon,
        coreColor: p.neonCore,
        extrudeStops: p.extrudeStops,
        wideGlowFilterId: 'skNeonWide',
        tightGlowFilterId: 'skNeonSubtle',
        textAnchor: 'middle',
        strokeWidth: 0.55,
      })}
      <text x="${exp.x + 138}" y="629" text-anchor="middle" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="13" font-weight="500" fill="${p.mutedCaption}">${exp.sub}</text>
    </g>`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="694" viewBox="0 0 960 694" fill="none" role="img" aria-label="Skills and Tech Stack — 3D Neon Animated Matrix">
  <style>${fontCss}${animRules}</style>
  <defs>
    <clipPath id="skClip"><rect x="0" y="0" width="960" height="694" rx="24"/></clipPath>
    <radialGradient id="skWallGlow" cx="320" cy="100" r="440" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.neon}" stop-opacity="0.13"/>
      <stop offset="100%" stop-color="${p.neon}" stop-opacity="0"/>
    </radialGradient>
    ${buildNeonFilters('sk')}
  </defs>

  <g clip-path="url(#skClip)">
    <rect x="0" y="0" width="960" height="694" fill="${p.bg}"/>
    <rect x="0" y="0" width="960" height="694" fill="url(#skWallGlow)"/>
    ${render3DPerspectiveStageGrid(960, 694, p.neon)}

    <!-- Glowing Calligraphic Script Eyebrow -->
    <g>
      ${renderNeonScript({
        text: 'Craft &amp; Mastery',
        x: 44,
        y: 56,
        fontSize: 29,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'skNeonTight',
      })}
      <line x1="244" y1="48" x2="372" y2="48" stroke="${p.neon}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#skNeonSubtle)"/>
      <polygon points="378,44.5 382,48 378,51.5 374,48" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.8" filter="url(#skNeonSubtle)"/>
    </g>

    <!-- Single-Color 3D Extruded Illuminated Neon Display Title -->
    ${mainTitle3D}

    <!-- Crisp High-Contrast Subtitle -->
    <text x="44" y="145" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="500" fill="${p.mutedCaption}" letter-spacing="0.4">Core Languages · AI &amp; ML Frameworks · Cloud &amp; Developer Tooling</text>

    <!-- Rotating 3D Wireframe Neon Crest -->
    ${render3DNeonCrest({
      cx: 866,
      cy: 84,
      radius: 32,
      p,
      label: '12 CORE',
      prefix: 'sk',
      glowFilterId: 'skNeonSubtle',
    })}

    <!-- 4x3 Wave-Levitating 3D Neon Skill Monoliths -->
    ${skillTiles}

    <!-- Ornamental Center Divider with Glowing Neon Parisienne Script -->
    <g>
      <line x1="42" y1="507" x2="352" y2="507" stroke="${p.neon}" stroke-opacity="0.58" stroke-width="1.2" filter="url(#skNeonSubtle)"/>
      <polygon points="362,503.5 366,507 362,510.5 358,507" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.8" filter="url(#skNeonSubtle)"/>
      ${renderNeonScript({
        text: 'Currently Exploring',
        x: 480,
        y: 515,
        fontSize: 27,
        neonColor: p.neon,
        coreColor: p.neonCore,
        tightGlowFilterId: 'skNeonTight',
        textAnchor: 'middle',
      })}
      <polygon points="598,503.5 602,507 598,510.5 594,507" fill="${p.neonCore}" stroke="${p.neon}" stroke-width="0.8" filter="url(#skNeonSubtle)"/>
      <line x1="608" y1="507" x2="912" y2="507" stroke="${p.neon}" stroke-opacity="0.58" stroke-width="1.2" filter="url(#skNeonSubtle)"/>
    </g>

    <!-- 3 Sculpted 3D Neon Exploration Pedestals -->
    ${exploringSvg}
  </g>

  ${renderLuxuryNeonFrame(960, 694, p, 'skNeonSubtle')}
</svg>`;
}
