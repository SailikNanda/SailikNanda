import os
import json
import urllib.request
import base64
import math
import html
from pathlib import Path
from datetime import date

U = "SailikNanda"


def fetch(url, data=None, token=None):
    headers = {"User-Agent": "sailiknanda-profile-renderer"}
    if token:
        headers["Authorization"] = "Bearer " + token
    if data:
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(
        url,
        data=json.dumps(data).encode() if data else None,
        headers=headers,
    )
    return urllib.request.urlopen(req).read()


def esc(value):
    return html.escape(str(value), quote=True)


def render_language_icon(lang, x, y):
    key = lang.strip().lower()
    if key in ("javascript", "js"):
        return (
            f'<g transform="translate({x},{y})">'
            '<rect width="20" height="20" rx="3.5" fill="#f7df1e"/>'
            '<text x="18" y="16.5" text-anchor="end" font-family="Arial,sans-serif" '
            'font-size="11" font-weight="800" fill="#111827" letter-spacing="-0.4">JS</text>'
            "</g>"
        )
    if key in ("typescript", "ts"):
        return (
            f'<g transform="translate({x},{y})">'
            '<rect width="20" height="20" rx="3.5" fill="#3178c6"/>'
            '<text x="18" y="16.5" text-anchor="end" font-family="Arial,sans-serif" '
            'font-size="11" font-weight="800" fill="#ffffff" letter-spacing="-0.4">TS</text>'
            "</g>"
        )
    if key in ("python", "py"):
        return (
            f'<g transform="translate({x},{y})">'
            '<rect width="20" height="20" rx="3.5" fill="#2b4f78"/>'
            '<path d="M9.9 3.1c-2.6 0-2.5 1.1-2.5 1.1v1.2h2.6v.4H6.4S4.6 5.6 4.6 8.3s1.5 2.6 1.5 2.6h.9V9.6s-.1-1.6 1.6-1.6h2.7s1.5 0 1.5-1.5V4.4s.2-1.3-2.9-1.3zm-1.4.8a.55.55 0 1 1 0 1.1.55.55 0 0 1 0-1.1z" fill="#63b3ed"/>'
            '<path d="M10.1 16.9c2.6 0 2.5-1.1 2.5-1.1v-1.2h-2.6v-.4h3.6s1.8.2 1.8-2.5-1.5-2.6-1.5-2.6h-.9v1.3s.1 1.6-1.6 1.6H8.7s-1.5 0-1.5 1.5v2.1s-.2 1.3 2.9 1.3zm1.4-.8a.55.55 0 1 1 0-1.1.55.55 0 0 1 0-1.1z" fill="#ffd43b"/>'
            "</g>"
        )
    if key in ("css", "css3"):
        return (
            f'<g transform="translate({x},{y})">'
            '<rect width="20" height="20" rx="3.5" fill="#7e57c2"/>'
            '<path d="M4.2 3.8h11.6l-1.05 11.4L10 16.6l-4.75-1.4L4.2 3.8z" fill="#5e35b1" opacity="0.45"/>'
            '<path d="M6.4 6.2h7.3l-.22 1.85h-3.6l3.4.01-.2 1.75h-4.7l.12 1.45h2.9l-.2 1.7-1.2.35-1.2-.35-.08-.95H7.05l.18 2.15 2.77.82 2.77-.82.43-4.65.16-1.7.15-1.6H6.4z" fill="#ffffff"/>'
            "</g>"
        )
    if key in ("html", "html5"):
        return (
            f'<g transform="translate({x},{y})">'
            '<rect width="20" height="20" rx="3.5" fill="#e34f26"/>'
            '<text x="10" y="14.5" text-anchor="middle" font-family="Arial,sans-serif" '
            'font-size="11" font-weight="800" fill="#ffffff">5</text>'
            "</g>"
        )
    initials = esc((lang.strip()[:2] or "??").upper())
    return (
        f'<g transform="translate({x},{y})">'
        '<rect width="20" height="20" rx="3.5" fill="#38bdf8"/>'
        f'<text x="10" y="14" text-anchor="middle" font-family="Arial,sans-serif" font-size="9.5" font-weight="700" fill="#0b0f19">{initials}</text>'
        "</g>"
    )


def compute_rarity(stars, total_contributions):
    if stars >= 500 or total_contributions >= 5000:
        return "LEGENDARY"
    if stars >= 150 or total_contributions >= 3000:
        return "EPIC"
    if stars >= 40 or total_contributions >= 2200:
        return "RARE"
    return "COMMON"


def render_collector_card(
    name,
    handle,
    subtitle,
    stars,
    followers,
    contributions,
    day_streak,
    repos_count,
    since_year,
    edition_year,
    rarity,
    languages,
    avatar_data_uri,
    footer_label="github.com/SailikNanda",
):
    stars_text = f"{stars:,}"
    followers_text = f"{followers:,}"
    contributions_text = f"{contributions:,}"
    streak_text = f"{day_streak:,}"
    meta_line = f"{rarity} · {repos_count} REPOS · SINCE {since_year}"
    edition_line = f"COLLECTOR'S EDITION · {edition_year}"
    star_x = 396 - len(stars_text) * 10 - 14

    lang_rows = []
    for idx, (lang_name, power) in enumerate(languages[:3]):
        icon_y = 315 + idx * 29
        text_y = 330 + idx * 29
        lang_rows.append(
            render_language_icon(lang_name, 79, icon_y)
            + f'<text x="109" y="{text_y}" font-size="15" font-weight="500" fill="#edf2f7" letter-spacing="-0.15">{esc(lang_name)}</text>'
            + f'<text x="401" y="{text_y}" text-anchor="end" font-size="13.5" font-weight="500" fill="#8b9ab2" letter-spacing="0.25">{power} PWR</text>'
        )

    stat_tiles = [
        (478, 214, stars_text, "STARS", "url(#statCyan)"),
        (682, 214, followers_text, "FOLLOWERS", "url(#statMint)"),
        (478, 314, contributions_text, "CONTRIBUTIONS", "url(#statCyan)"),
        (682, 314, streak_text, "DAY STREAK", "url(#statMint)"),
    ]
    stats_svg = "".join(
        f'<g class="stat-tile">'
        f'<rect class="stat-tile-bg" x="{tx}" y="{ty}" width="188" height="86" rx="13" fill="url(#tileBg)" stroke="#1f2438" stroke-width="1.2"/>'
        f'<text x="{tx + 21}" y="{ty + 42}" font-size="31" font-weight="500" fill="{grad}" letter-spacing="-0.6">{esc(val)}</text>'
        f'<text x="{tx + 21}" y="{ty + 66}" font-size="11" font-weight="500" fill="#7c879c" letter-spacing="1.45">{label}</text>'
        f"</g>"
        for tx, ty, val, label, grad in stat_tiles
    )

    footer_svg = (
        f'<text x="928" y="434" text-anchor="end" font-size="11" font-weight="500" fill="#636c7e" letter-spacing="0.2">{esc(footer_label)}</text>'
        if footer_label
        else ""
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="960" height="456" viewBox="0 0 960 456" fill="none" role="img" aria-label="{esc(name)} GitHub Collector's Edition Profile Card">
  <style>
    .holo-card-anim {{
      transform-box: view-box;
      transform-origin: 240px 228px;
      animation: holoFloat 5.2s ease-in-out infinite;
      transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }}
    .holo-card-anim:hover {{
      animation-play-state: paused;
      transform: translateY(-11px) translateX(4px) rotate(-1.6deg) scale(1.032);
    }}
    .stat-tile-bg {{
      transition: stroke 180ms ease;
    }}
    .stat-tile:hover .stat-tile-bg {{
      stroke: #38d2e2;
    }}
    @keyframes holoFloat {{
      0%, 100% {{ transform: translateY(0px) rotate(0deg); }}
      50% {{ transform: translateY(-6px) rotate(-0.7deg); }}
    }}
    @media (prefers-reduced-motion: reduce) {{
      .holo-card-anim {{ animation: none !important; }}
    }}
  </style>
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
    <clipPath id="holoFrameClip"><rect x="56" y="38" width="368" height="380" rx="22"/></clipPath>
    <clipPath id="innerCardClip"><rect x="63" y="45" width="354" height="366" rx="16"/></clipPath>
    <clipPath id="photoClip"><rect x="79" y="96" width="322" height="184" rx="10"/></clipPath>
    <filter id="cardShadow" x="30" y="18" width="420" height="420" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000000" flood-opacity="0.55"/>
    </filter>
  </defs>
  <rect x="0" y="0" width="960" height="456" rx="26" fill="url(#outerBg)"/>
  <g transform="rotate(1.1 240 228)" filter="url(#cardShadow)" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif">
    <g class="holo-card-anim">
      <g clip-path="url(#holoFrameClip)">
        <rect x="56" y="38" width="368" height="380" fill="url(#holoBase)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoTopLeft)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoTopRight)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoBottomLeft)"/>
        <rect x="56" y="38" width="368" height="380" fill="url(#holoBottomRight)"/>
      </g>
      <rect x="63" y="45" width="354" height="366" rx="16" fill="url(#innerCardBg)"/>
      <rect x="63" y="45" width="354" height="366" rx="16" fill="url(#foilSheen)" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
      <text x="79" y="80" font-size="24" font-weight="600" fill="#ffffff" letter-spacing="-0.4">{esc(name)}</text>
      <g transform="translate({star_x:.1f}, 66.5)">
        <path d="M6.2 0.5L7.9 4.25L12 4.7L8.9 7.45L9.75 11.5L6.2 9.45L2.65 11.5L3.5 7.45L0.4 4.7L4.5 4.25L6.2 0.5Z" fill="#f5c542"/>
      </g>
      <text x="401" y="78" text-anchor="end" font-size="15.5" font-weight="600" fill="#f5c542" letter-spacing="-0.2">{esc(stars_text)}</text>
      <image x="79" y="83" width="322" height="232" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" href="{avatar_data_uri}" xlink:href="{avatar_data_uri}"/>
      <rect x="79" y="96" width="322" height="184" rx="10" fill="url(#photoGlaze)"/>
      <rect x="79" y="96" width="322" height="184" rx="10" fill="url(#photoVignette)"/>
      <rect x="79.5" y="96.5" width="321" height="183" rx="9.5" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>
      <text x="79" y="303" font-size="11" font-weight="600" fill="#7c96bc" letter-spacing="1.35">{esc(meta_line)}</text>
      {''.join(lang_rows)}
    </g>
  </g>
  <g font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif">
    <text x="478" y="92" font-size="11.5" font-weight="600" fill="#7ba3c7" letter-spacing="2.2">{esc(edition_line)}</text>
    <text x="475" y="148" font-size="45" font-weight="600" fill="#ffffff" letter-spacing="-1.2">{esc(handle)}</text>
    <text x="478" y="179" font-size="16" font-weight="400" fill="#99a4b8" letter-spacing="-0.15">{esc(subtitle)}</text>
    {stats_svg}
    {footer_svg}
  </g>
</svg>'''


def format_compact_contributions(total):
    safe = max(0, int(round(total)))
    if safe >= 1_000_000:
        return f"{safe / 1_000_000:.1f}".rstrip("0").rstrip(".") + "M"
    if safe >= 1_000:
        return f"{safe / 1_000:.1f}".rstrip("0").rstrip(".") + "K"
    return f"{safe:,}"


def get_tower_palette(count, busiest_day):
    if count <= 0:
        return ("#1d6c6d", "#175a5c", "#124a4c")
    ratio = count / max(busiest_day, 20)
    if ratio >= 0.42 or count >= 55:
        return ("#c9faf2", "#97e3d8", "#5ebfb3")
    if ratio >= 0.16 or count >= 22:
        return ("#8beae0", "#67d1c4", "#3ea89c")
    if ratio >= 0.05 or count >= 7:
        return ("#5ad9c7", "#3fbcae", "#269186")
    return ("#3ec2b2", "#2da597", "#1c7c73")


def render_city_card(
    weeks_matrix,
    handle="@sailiknanda",
    title="CONTRIBUTION CITY",
    subtitle="contributions in the last year",
    attribution="3D view: github-profile-3d-contrib (MIT)",
    footer_label="github.com/SailikNanda",
    max_tower_height=158,
):
    total = sum(max(0, int(v)) for col in weeks_matrix for v in col)
    active_days = sum(1 for col in weeks_matrix for v in col if v > 0)
    busiest_day = max((int(v) for col in weeks_matrix for v in col), default=0)
    compact_total = format_compact_contributions(total)

    week_count = len(weeks_matrix)
    first_active_week = next((i for i, col in enumerate(weeks_matrix) if any(v > 0 for v in col)), 0)
    active_span = max(1, week_count - 1 - first_active_week)

    ux, uy = 9.45, 5.45
    vx, vy = -9.45, 5.45
    origin_x, origin_y = 358.0, 66.0
    denom = max(busiest_day, 20) ** 0.84
    empty_top, empty_right, empty_left = get_tower_palette(0, busiest_day)

    def fmt_pts(pts):
        return " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)

    cells = []
    clip_defs = []
    for w, col in enumerate(weeks_matrix):
        for d in range(7):
            count = max(0, int(col[d])) if d < len(col) else 0
            tx = origin_x + w * ux + d * vx
            ty = origin_y + w * uy + d * vy
            rx, ry = tx + ux, ty + uy
            bx, by = tx + ux + vx, ty + uy + vy
            lx, ly = tx + vx, ty + vy

            slab = 3.5
            cells.append(
                f'<polygon points="{fmt_pts([(tx, ty), (rx, ry), (bx, by), (lx, ly)])}" fill="{empty_top}" stroke="#0b3d3f" stroke-width="0.6" stroke-linejoin="round"/>'
            )
            cells.append(
                f'<polygon points="{fmt_pts([(lx, ly), (bx, by), (bx, by + slab), (lx, ly + slab)])}" fill="{empty_left}" stroke="#0b3d3f" stroke-width="0.5" stroke-linejoin="round"/>'
            )
            cells.append(
                f'<polygon points="{fmt_pts([(bx, by), (rx, ry), (rx, ry + slab), (bx, by + slab)])}" fill="{empty_right}" stroke="#0b3d3f" stroke-width="0.5" stroke-linejoin="round"/>'
            )

            if count > 0:
                top_c, right_c, left_c = get_tower_palette(count, busiest_day)
                h = 7.0 + ((count ** 0.84) / denom) * max_tower_height
                base_drop = 3.5
                wave_progress = max(0, w - first_active_week) / active_span
                delay_ms = round(80 + wave_progress * 960 + d * 24)
                clip_id = f"bc-{w}-{d}"
                clip_defs.append(
                    f'<clipPath id="{clip_id}"><polygon points="{fmt_pts([(lx - 0.8, ty - h - 8), (rx + 0.8, ty - h - 8), (rx + 0.8, ry + base_drop + 0.6), (bx, by + base_drop + 0.6), (lx - 0.8, ly + base_drop + 0.6)])}"/></clipPath>'
                )
                tower = (
                    f'<polygon points="{fmt_pts([(lx, ly - h), (bx, by - h), (bx, by + base_drop), (lx, ly + base_drop)])}" fill="{left_c}" stroke="#0e484a" stroke-width="0.45" stroke-linejoin="round"/>'
                    f'<polygon points="{fmt_pts([(bx, by - h), (rx, ry - h), (rx, ry + base_drop), (bx, by + base_drop)])}" fill="{right_c}" stroke="#0e484a" stroke-width="0.45" stroke-linejoin="round"/>'
                    f'<polygon points="{fmt_pts([(tx, ty - h), (rx, ry - h), (bx, by - h), (lx, ly - h)])}" fill="{top_c}" stroke="#0e484a" stroke-width="0.45" stroke-linejoin="round"/>'
                )
                cells.append(
                    f'<g clip-path="url(#{clip_id})"><g class="city-bldg" style="--rise-y:{h:.1f}px;animation-delay:{delay_ms}ms">{tower}</g></g>'
                )

    attr_svg = (
        f'<text x="36" y="440" font-size="11.5" font-weight="400" fill="#5da69d" letter-spacing="0.1">{esc(attribution)}</text>'
        if attribution
        else ""
    )
    footer_svg = (
        f'<text x="924" y="442" text-anchor="end" font-size="11.5" font-weight="400" fill="#6ab4aa" letter-spacing="0.15">{esc(footer_label)}</text>'
        if footer_label
        else ""
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="464" viewBox="0 0 960 464" fill="none" role="img" aria-label="{esc(handle)} Contribution City — {total:,} contributions in the last year">
  <style>
    .city-bldg {{
      animation: cityRise 6400ms linear infinite both;
    }}
    @keyframes cityRise {{
      0% {{ transform: translateY(var(--rise-y)); animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }}
      16% {{ transform: translateY(0px); }}
      62% {{ transform: translateY(0px); animation-timing-function: cubic-bezier(0.55, 0, 0.85, 0.35); }}
      78% {{ transform: translateY(var(--rise-y)); }}
      100% {{ transform: translateY(var(--rise-y)); }}
    }}
    @media (prefers-reduced-motion: reduce) {{
      .city-bldg {{ animation: none !important; transform: none !important; }}
    }}
  </style>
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
    <clipPath id="cityOuterClip"><rect x="0" y="0" width="960" height="464" rx="24"/></clipPath>
    {''.join(clip_defs)}
  </defs>
  <g clip-path="url(#cityOuterClip)">
    <rect x="0" y="0" width="960" height="464" rx="24" fill="url(#cityCardBg)"/>
    <rect x="0" y="0" width="960" height="464" rx="24" fill="url(#cityGlow)"/>
    <g font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif">
      <text x="36" y="58" font-size="13" font-weight="600" fill="#7ee0d0" letter-spacing="1.85">{esc(title)}</text>
      <text x="36" y="101" font-size="38" font-weight="700" fill="#ffffff" letter-spacing="-0.8">{esc(compact_total)}</text>
      <text x="36" y="124" font-size="13.5" font-weight="400" fill="#8ad5ca">{esc(subtitle)}</text>
      <text x="36" y="162" font-size="13.5" font-weight="400" fill="#9de1d6">{active_days} active days</text>
      <text x="36" y="184" font-size="13.5" font-weight="400" fill="#9de1d6">Busiest day: {busiest_day}</text>
      <text x="36" y="420" font-size="12.5" font-weight="500" fill="#79c2b8">{esc(handle)}</text>
      {attr_svg}
      {footer_svg}
    </g>
    <g>
      {''.join(cells)}
    </g>
  </g>
  <rect x="0.75" y="0.75" width="958.5" height="462.5" rx="23.25" stroke="#1f706f" stroke-opacity="0.7" stroke-width="1.5"/>
</svg>'''


ACTIVITY_LEVEL_COLORS = ("#101c2d", "#144a6b", "#17709e", "#1f9fd9", "#2ad0ff")


def get_activity_level(count, max_day):
    safe = max(0, int(count))
    if safe <= 0:
        return 0
    ratio = safe / max(max_day, 12)
    if ratio >= 0.50:
        return 4
    if ratio >= 0.25:
        return 3
    if ratio >= 0.08:
        return 2
    return 1


def render_activity_card(
    weeks_matrix,
    title="Contribution Activity",
    subtitle_suffix="contributions in the last year",
    less_label="Less",
    more_label="More",
    footer_label="github.com/SailikNanda",
):
    total = sum(max(0, int(v)) for col in weeks_matrix for v in col)
    max_day = max((int(v) for col in weeks_matrix for v in col), default=0)
    week_count = min(53, len(weeks_matrix))
    first_active_week = next(
        (i for i, col in enumerate(weeks_matrix[:week_count]) if any(v > 0 for v in col)),
        0,
    )
    active_span = max(1, week_count - 1 - first_active_week)

    grid_x, grid_y = 52.0, 117.0
    pitch = 15.7
    cell_size = 12.2
    cell_rx = 2.6

    cells = []
    for w in range(week_count):
        col = weeks_matrix[w]
        for d in range(7):
            count = max(0, int(col[d])) if d < len(col) else 0
            level = get_activity_level(count, max_day)
            x = grid_x + w * pitch
            y = grid_y + d * pitch
            fill = ACTIVITY_LEVEL_COLORS[level]
            if level == 0:
                cells.append(
                    f'<rect x="{x:.1f}" y="{y:.1f}" width="{cell_size}" height="{cell_size}" rx="{cell_rx}" fill="{fill}" fill-opacity="0.82"/>'
                )
            else:
                wave_progress = max(0, w - first_active_week) / active_span
                delay_ms = round(90 + wave_progress * 820 + d * 24)
                cx = x + cell_size / 2
                cy = y + cell_size / 2
                glow = ' filter="url(#peakCellGlow)"' if level == 4 else ""
                cells.append(
                    f'<rect x="{x:.1f}" y="{y:.1f}" width="{cell_size}" height="{cell_size}" rx="{cell_rx}" fill="{ACTIVITY_LEVEL_COLORS[0]}" fill-opacity="0.82"/>'
                )
                cells.append(
                    f'<rect class="act-cell" x="{x:.1f}" y="{y:.1f}" width="{cell_size}" height="{cell_size}" rx="{cell_rx}" fill="{fill}"{glow} style="transform-origin:{cx:.1f}px {cy:.1f}px;animation-delay:{delay_ms}ms"/>'
                )

    legend_squares = "".join(
        f'<rect x="{740 + idx * 17}" y="72" width="13" height="13" rx="3" fill="{color}"'
        + (' fill-opacity="0.88"' if idx == 0 else "")
        + "/>"
        for idx, color in enumerate(ACTIVITY_LEVEL_COLORS)
    )
    subtitle_text = f"{total:,} {subtitle_suffix}".strip()
    footer_svg = (
        f'<text x="916" y="261" text-anchor="end" font-size="11.5" font-weight="400" fill="#737294" letter-spacing="0.15">{esc(footer_label)}</text>'
        if footer_label
        else ""
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="274" viewBox="0 0 960 274" fill="none" role="img" aria-label="{esc(title)} — {esc(subtitle_text)}">
  <style>
    .act-cell {{
      transform-box: view-box;
      animation: cellPop 5800ms linear infinite both;
      transition: filter 160ms ease;
    }}
    .act-cell:hover {{ filter: brightness(1.28); }}
    @keyframes cellPop {{
      0% {{ transform: scale(0.28); opacity: 0; animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1); }}
      12% {{ transform: scale(1); opacity: 1; }}
      62% {{ transform: scale(1); opacity: 1; animation-timing-function: cubic-bezier(0.55, 0, 0.85, 0.35); }}
      76% {{ transform: scale(0.28); opacity: 0; }}
      100% {{ transform: scale(0.28); opacity: 0; }}
    }}
    @media (prefers-reduced-motion: reduce) {{
      .act-cell {{ animation: none !important; transform: none !important; opacity: 1 !important; }}
    }}
  </style>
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
    <clipPath id="actOuterClip"><rect x="0" y="0" width="960" height="274" rx="26"/></clipPath>
  </defs>
  <g clip-path="url(#actOuterClip)">
    <rect x="0" y="0" width="960" height="274" rx="26" fill="url(#actOuterBg)"/>
    <rect x="0" y="0" width="960" height="274" rx="26" fill="url(#actTopCyanGlow)"/>
    <rect x="0" y="0" width="960" height="274" rx="26" fill="url(#actRightVioletGlow)"/>
    <rect x="30" y="28" width="900" height="212" rx="22" fill="url(#actInnerBg)" stroke="url(#actInnerStroke)" stroke-width="1.25"/>
    <g font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif">
      <text x="52" y="72" font-size="29" font-weight="500" fill="url(#actTitleGrad)" letter-spacing="-0.45">{esc(title)}</text>
      <text x="54" y="99" font-size="15.5" font-weight="400" fill="#a2b6cc" letter-spacing="-0.15">{esc(subtitle_text)}</text>
      <text x="730" y="83" text-anchor="end" font-size="13" font-weight="400" fill="#95abc2">{esc(less_label)}</text>
      {legend_squares}
      <text x="835" y="83" text-anchor="start" font-size="13" font-weight="400" fill="#95abc2">{esc(more_label)}</text>
      {footer_svg}
    </g>
    <g>
      {''.join(cells)}
    </g>
  </g>
  <rect x="0.75" y="0.75" width="958.5" height="272.5" rx="25.25" stroke="url(#actOuterStroke)" stroke-width="1.5"/>
</svg>'''


BEHIND_GOLD_COLORS = ("#1d1911", "#46381a", "#765c23", "#b38c36", "#f5d87e")


def compute_behind_stats(weeks_matrix):
    total = 0
    longest_streak = 0
    current_run = 0
    max_day = 0
    for week in weeks_matrix:
        for raw in week:
            count = max(0, int(round(raw)))
            total += count
            if count > max_day:
                max_day = count
            if count > 0:
                current_run += 1
                if current_run > longest_streak:
                    longest_streak = current_run
            else:
                current_run = 0
    return total, longest_streak, max_day


def get_behind_level(count, max_day):
    safe = max(0, int(round(count)))
    if safe <= 0:
        return 0
    denom = max(max_day, 12)
    ratio = safe / denom
    if ratio >= 0.5:
        return 4
    if ratio >= 0.25:
        return 3
    if ratio >= 0.08:
        return 2
    return 1


def render_behind_card(
    weeks_matrix,
    days_on_set=3,
    longest_shoot=None,
    scenes_this_year=None,
    kicker_title="BEHIND THE SCENES · 26 WEEKS",
    days_on_set_label="DAYS ON SET",
    longest_shoot_label="LONGEST SHOOT",
    scenes_label="SCENES THIS YEAR",
    animated=True,
):
    last26 = weeks_matrix[-26:]
    total_calc, longest_calc, max_day = compute_behind_stats(weeks_matrix)
    resolved_longest = longest_calc if longest_shoot is None else max(0, int(round(longest_shoot)))
    resolved_scenes = total_calc if scenes_this_year is None else max(0, int(round(scenes_this_year)))
    resolved_days = max(0, int(round(days_on_set)))

    grid_start_x = 38.0
    grid_start_y = 86.0
    pitch = 17.6
    cell_size = 14
    cell_rx = 3

    cells = []
    col_count = len(last26)
    for w, col in enumerate(last26):
        for d in range(7):
            count = max(0, int(round(col[d]))) if d < len(col) else 0
            level = get_behind_level(count, max_day)
            # Pic #4 renders rows bottom-to-top (row = 6 - d)
            row = 6 - d
            x = grid_start_x + w * pitch
            y = grid_start_y + row * pitch
            fill = BEHIND_GOLD_COLORS[level]

            if level == 0:
                cells.append(
                    f'<rect x="{x:.1f}" y="{y:.1f}" width="{cell_size}" height="{cell_size}" rx="{cell_rx}" fill="{fill}" fill-opacity="0.9"/>'
                )
            else:
                delay_ms = round(80 + (w / max(1, col_count - 1)) * 780 + row * 22)
                cx = x + cell_size / 2.0
                cy = y + cell_size / 2.0
                glow_attr = ' filter="url(#goldPeakGlow)"' if level == 4 else ""
                if animated:
                    cells.append(
                        f'<rect x="{x:.1f}" y="{y:.1f}" width="{cell_size}" height="{cell_size}" rx="{cell_rx}" fill="{BEHIND_GOLD_COLORS[0]}" fill-opacity="0.9"/>'
                    )
                    cells.append(
                        f'<rect class="bts-cell" x="{x:.1f}" y="{y:.1f}" width="{cell_size}" height="{cell_size}" rx="{cell_rx}" fill="{fill}"{glow_attr} style="transform-origin:{cx:.1f}px {cy:.1f}px;animation-delay:{delay_ms}ms"/>'
                    )
                else:
                    cells.append(
                        f'<rect x="{x:.1f}" y="{y:.1f}" width="{cell_size}" height="{cell_size}" rx="{cell_rx}" fill="{fill}"{glow_attr}/>'
                    )

    days_text = f"{resolved_days} {'day' if resolved_days == 1 else 'days'}"
    longest_text = f"{resolved_longest} {'day' if resolved_longest == 1 else 'days'}"
    scenes_text = f"{resolved_scenes:,}"

    animation_style = (
        """<style>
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
  </style>"""
        if animated
        else ""
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="276" viewBox="0 0 960 276" fill="none" role="img" aria-label="{esc(kicker_title)} — {esc(days_text)} on set, {esc(longest_text)} longest shoot, {esc(scenes_text)} scenes this year">
  {animation_style}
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
      <text x="38" y="54" font-size="12.5" font-weight="500" fill="#c2a978" letter-spacing="3.5">{esc(kicker_title)}</text>

      <text x="582" y="96" font-size="12" font-weight="500" fill="#a3916e" letter-spacing="1.2">{esc(days_on_set_label)}</text>
      <text x="582" y="122" font-size="23" font-weight="500" fill="#f3ecdc" letter-spacing="-0.3">{esc(days_text)}</text>

      <text x="582" y="153" font-size="12" font-weight="500" fill="#a3916e" letter-spacing="1.2">{esc(longest_shoot_label)}</text>
      <text x="582" y="179" font-size="23" font-weight="500" fill="#f3ecdc" letter-spacing="-0.3">{esc(longest_text)}</text>

      <text x="582" y="210" font-size="12" font-weight="500" fill="#a3916e" letter-spacing="1.2">{esc(scenes_label)}</text>
      <text x="582" y="236" font-size="23" font-weight="500" fill="#f3ecdc" letter-spacing="-0.3">{esc(scenes_text)}</text>
    </g>

    <g>
      {''.join(cells)}
    </g>
  </g>

  <rect x="0.75" y="0.75" width="958.5" height="274.5" rx="21.25" stroke="url(#btsBorder)" stroke-width="1.25"/>
</svg>'''


def render_coding_room(
    name="Sailik Nanda",
    greeting_prefix="Hey",
    screen_status_line="ERA_OS // BUILDING...",
    rain_enabled=True,
    animated=True,
):
    safe_name = (name or "Sailik Nanda").strip() or "Sailik Nanda"
    safe_status = (screen_status_line or "ERA_OS // BUILDING...").strip() or "ERA_OS // BUILDING..."

    blind_slats = []
    for i in range(16):
        y_left = -24 + i * 21
        y_right = -98 + i * 21
        slat_h = 10
        gap_h = 11
        slit_fill = "#8ddbd0" if i < 10 else "#65b4ad"
        slit_op = "0.95" if i < 8 else "0.82"
        blind_slats.append(
            f'<polygon points="0,{y_left} 266,{y_right} 266,{y_right + gap_h} 0,{y_left + gap_h}" fill="{slit_fill}" fill-opacity="{slit_op}"/>'
        )
        blind_slats.append(
            f'<polygon points="0,{y_left + gap_h} 266,{y_right + gap_h} 266,{y_right + gap_h + slat_h} 0,{y_left + gap_h + slat_h}" fill="#1a3138"/>'
        )
        blind_slats.append(
            f'<polygon points="0,{y_left + gap_h} 266,{y_right + gap_h} 266,{y_right + gap_h + 2} 0,{y_left + gap_h + 2}" fill="#355860"/>'
        )

    rain_specs = [
        (24, 12, 34, 1.15, 0),
        (56, 40, 42, 0.95, -0.4),
        (92, -10, 38, 1.25, -0.8),
        (124, 24, 44, 1.05, -0.2),
        (158, -18, 36, 0.9, -0.6),
        (190, 14, 40, 1.18, -0.9),
        (222, -24, 34, 1.0, -0.3),
        (248, 18, 38, 1.12, -0.7),
        (40, 110, 32, 1.08, -0.5),
        (108, 95, 40, 0.92, -0.1),
        (174, 80, 36, 1.22, -0.75),
        (236, 74, 34, 0.98, -0.25),
    ]
    rain_svg = ""
    if rain_enabled:
        rain_parts = []
        for rx, ry, rlen, rdur, rdel in rain_specs:
            style_attr = f' style="animation-duration:{rdur}s;animation-delay:{rdel}s"' if animated else ""
            rain_parts.append(
                f'<rect class="cr-rain" x="{rx}" y="{ry}" width="3" height="{rlen}" fill="#e1fffb" fill-opacity="0.72"{style_attr}/>'
            )
        rain_svg = "".join(rain_parts)

    kb_keys = []
    for row in range(4):
        for col in range(10):
            kx = 290 + col * 11 - row * 4
            ky = 228 + col * 2.2 + row * 6.5
            is_lit = (row == 1 and col >= 5) or (row == 2 and col >= 6)
            kb_keys.append(
                f'<rect x="{kx:.1f}" y="{ky:.1f}" width="7" height="4" fill="{"#92c4d4" if is_lit else "#6c8788"}"/>'
            )

    wall_bricks = []
    for i in range(14):
        bx = 288 + (i % 7) * 86
        by = 18 + (i // 7) * 56
        wall_bricks.append(f'<rect x="{bx}" y="{by}" width="16" height="4" fill="#21353b" fill-opacity="0.55"/>')

    code_line_widths = [68, 96, 54, 108, 82, 42, 92, 74, 104, 60]
    code_lines = []
    for idx, cw in enumerate(code_line_widths):
        cy = 12 + idx * 10
        color = "#a8f0ff" if idx == 0 else ("#8ed4ff" if idx % 3 == 0 else "#d8f3ff")
        style_attr = f' style="animation-delay:{idx * 0.28:.2f}s"' if animated else ""
        code_lines.append(
            f'<rect class="cr-code-line" x="8" y="{cy}" width="{cw}" height="4" fill="{color}"{style_attr}/>'
        )
    code_lines_svg = "".join(code_lines)

    animation_css = (
        """<style>
    .cr-rain { animation: crRainFall 1.05s linear infinite; }
    @keyframes crRainFall {
      0% { transform: translate(16px, -48px); opacity: 0; }
      18% { opacity: 0.78; }
      82% { opacity: 0.72; }
      100% { transform: translate(-26px, 210px); opacity: 0; }
    }
    .cr-crt-glow { animation: crGlowPulse 2.8s ease-in-out infinite; }
    @keyframes crGlowPulse {
      0%, 100% { opacity: 0.88; }
      35% { opacity: 1; }
      62% { opacity: 0.82; }
      80% { opacity: 0.96; }
    }
    .cr-cursor { animation: crCursorBlink 0.9s steps(1, end) infinite; }
    @keyframes crCursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .cr-code-stream { animation: crCodeScroll 7.5s steps(10, end) infinite; }
    @keyframes crCodeScroll {
      0% { transform: translateY(0px); }
      100% { transform: translateY(-40px); }
    }
    .cr-code-line { animation: crLinePulse 2.6s steps(2, end) infinite; }
    @keyframes crLinePulse {
      0%, 100% { opacity: 0.95; }
      50% { opacity: 0.65; }
    }
    .cr-head { transform-origin: 492px 262px; animation: crHeadBob 1.9s ease-in-out infinite; }
    @keyframes crHeadBob {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      45% { transform: translateY(3px) rotate(1.1deg); }
      75% { transform: translateY(1px) rotate(-0.5deg); }
    }
    .cr-arm-right { transform-origin: 545px 316px; animation: crRightHand 1.4s steps(3, end) infinite; }
    @keyframes crRightHand {
      0%, 100% { transform: translate(0px, 0px); }
      33% { transform: translate(3px, -2px); }
      66% { transform: translate(-2px, 1px); }
    }
    .cr-arm-left { transform-origin: 422px 298px; animation: crLeftType 0.55s steps(2, end) infinite; }
    @keyframes crLeftType {
      0%, 100% { transform: translate(0px, 0px); }
      50% { transform: translate(-2px, -3px); }
    }
    .cr-led-green { animation: crLedSteady 3.2s steps(2, end) infinite; }
    @keyframes crLedSteady {
      0%, 88% { opacity: 1; }
      90%, 100% { opacity: 0.35; }
    }
    .cr-led-amber { animation: crLedFlicker 0.65s steps(2, end) infinite; }
    @keyframes crLedFlicker {
      0% { opacity: 1; }
      30% { opacity: 0.15; }
      55% { opacity: 0.95; }
      80% { opacity: 0.25; }
      100% { opacity: 1; }
    }
    .cr-led-red { animation: crLedSlow 1.8s steps(2, end) infinite; }
    @keyframes crLedSlow {
      0%, 55% { opacity: 1; }
      56%, 100% { opacity: 0.2; }
    }
    .cr-steam-1 { animation: crSteamRise 2.9s ease-out infinite; }
    .cr-steam-2 { animation: crSteamRise 2.9s ease-out 1.45s infinite; }
    @keyframes crSteamRise {
      0% { transform: translate(0px, 0px); opacity: 0; }
      25% { opacity: 0.65; }
      75% { transform: translate(4px, -22px); opacity: 0.35; }
      100% { transform: translate(-2px, -36px); opacity: 0; }
    }
    .cr-clock-sec { transform-origin: 650px 44px; animation: crClockTick 12s steps(12, end) infinite; }
    @keyframes crClockTick {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .cr-dust { animation: crDustFloat 6.5s ease-in-out infinite; }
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
  </style>"""
        if animated
        else ""
    )

    dust_delay_1 = ' style="animation-delay:2.1s"' if animated else ""
    dust_delay_2 = ' style="animation-delay:3.8s"' if animated else ""

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" fill="none" role="img" aria-label="{esc(f"{greeting_prefix} I'm {safe_name} — animated late-night pixel-art coding room")}">
  {animation_css}
  <defs>
    <clipPath id="crFrameClip"><rect x="0" y="0" width="960" height="540" rx="14"/></clipPath>
    <clipPath id="crWindowClip"><polygon points="0,0 264,0 264,228 0,342"/></clipPath>
    <clipPath id="crScreenClip"><rect x="0" y="0" width="128" height="106" rx="2"/></clipPath>
    <clipPath id="crDeskTopClip"><polygon points="104,296 364,196 846,282 710,418 226,356"/></clipPath>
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
    <g shape-rendering="crispEdges">
      <rect x="0" y="0" width="960" height="540" fill="#101c22"/>
      <polygon points="0,0 292,0 292,262 0,388" fill="#23373d"/>
      <polygon points="292,0 960,0 960,340 292,262" fill="#293d42"/>
      <polygon points="824,0 960,0 960,540 824,440" fill="#18272d"/>
      {''.join(wall_bricks)}
      <polygon points="0,378 292,254 292,266 0,390" fill="#16252a"/>
      <polygon points="292,254 824,316 824,328 292,266" fill="#18272c"/>
      <polygon points="0,388 292,262 960,340 960,540 0,540" fill="#0d171c"/>
      <polygon points="0,440 310,310 560,540 0,540" fill="#122026"/>
    </g>

    <g shape-rendering="crispEdges">
      <polygon points="0,0 278,0 278,238 0,356" fill="#122126"/>
      <polygon points="264,0 278,0 278,238 264,228" fill="#324c51"/>
      <polygon points="0,342 264,228 278,238 0,360" fill="#4f6c6e"/>
      <g clip-path="url(#crWindowClip)">
        <rect x="0" y="0" width="268" height="346" fill="url(#crNightSky)"/>
        <rect x="14" y="130" width="38" height="190" fill="#3a7d80"/>
        <rect x="64" y="96" width="52" height="220" fill="#2f6c72"/>
        <rect x="132" y="114" width="44" height="200" fill="#37777b"/>
        <rect x="190" y="72" width="58" height="230" fill="#296169"/>
        {rain_svg}
        {''.join(blind_slats)}
        <rect x="74" y="0" width="3" height="292" fill="#112228"/>
        <rect x="196" y="0" width="3" height="246" fill="#112228"/>
      </g>
    </g>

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
      <rect class="cr-dust" x="234" y="128" width="3" height="3" fill="#c7faf2" fill-opacity="0.45"{dust_delay_1}/>
      <rect class="cr-dust" x="292" y="196" width="4" height="4" fill="#a8e8e0" fill-opacity="0.4"{dust_delay_2}/>
    </g>

    <g shape-rendering="crispEdges">
      <rect x="348" y="0" width="218" height="118" fill="#5e614e"/>
      <rect x="356" y="6" width="202" height="104" fill="#3c4642"/>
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
      <rect x="418" y="72" width="22" height="24" fill="#c9b468"/>
    </g>

    <g shape-rendering="crispEdges">
      <rect x="614" y="8" width="72" height="72" fill="#4c5c5c"/>
      <rect x="620" y="14" width="60" height="60" fill="#1e2d32"/>
      <rect x="624" y="18" width="52" height="52" fill="#2c3e43"/>
      <rect x="648" y="21" width="4" height="6" fill="#8fa8a6"/>
      <rect x="648" y="61" width="4" height="6" fill="#8fa8a6"/>
      <rect x="627" y="42" width="6" height="4" fill="#8fa8a6"/>
      <rect x="667" y="42" width="6" height="4" fill="#8fa8a6"/>
      <rect x="648" y="26" width="4" height="20" fill="#c2d6d0"/>
      <rect x="636" y="42" width="14" height="4" fill="#c2d6d0"/>
      <rect class="cr-clock-sec" x="649" y="24" width="2" height="20" fill="#e05646"/>
      <rect x="648" y="42" width="4" height="4" fill="#f0f7f4"/>
    </g>

    <g shape-rendering="crispEdges">
      <rect x="852" y="212" width="24" height="36" fill="#465859"/>
      <rect x="858" y="218" width="12" height="10" fill="#1d2c30"/>
      <rect x="858" y="232" width="12" height="10" fill="#1d2c30"/>
    </g>
    <path d="M862 224 C878 260 886 300 842 332" stroke="#101b20" stroke-width="5" fill="none"/>
    <path d="M866 238 C896 276 902 320 846 362" stroke="#16242a" stroke-width="4" fill="none"/>

    <g shape-rendering="crispEdges">
      <polygon points="104,296 364,196 490,236 226,356" fill="#495d5c"/>
      <polygon points="364,196 846,282 710,418 226,356" fill="#3f5353"/>
      <polygon points="104,296 364,196 382,202 126,306" fill="#637e7a"/>
      <polygon points="104,296 226,356 226,374 104,314" fill="#233337"/>
      <polygon points="226,356 710,418 710,438 226,374" fill="#1c2b2f"/>
      <polygon points="710,418 846,282 846,302 710,438" fill="#121e22"/>
      <polygon points="226,374 710,438 710,540 226,540" fill="#0d171b"/>
      <polygon points="710,438 846,302 846,486 710,540" fill="#142228"/>
      <polygon points="88,322 256,392 256,540 88,486" fill="#1f2e33"/>
      <polygon points="106,352 242,408 242,462 106,406" fill="#293b40"/>
      <polygon points="154,392 194,408 194,418 154,402" fill="#4f6669"/>
      <polygon points="106,422 242,478 242,532 106,476" fill="#243439"/>
      <polygon points="154,462 194,478 194,488 154,472" fill="#4f6669"/>
      <polygon points="564,452 720,412 854,462 706,540 564,540" fill="#1b2a31"/>
      <polygon points="582,464 686,434 686,522 582,540" fill="#283c45"/>
      <polygon points="600,456 626,448 626,526 600,534" fill="#3a5261"/>
      <polygon points="632,448 656,440 656,518 632,526" fill="#2c414f"/>
      <polygon points="664,442 684,436 684,514 664,520" fill="#4b6472"/>
      <polygon points="564,452 720,412 728,418 572,460" fill="#2a5388"/>
    </g>

    <g clip-path="url(#crDeskTopClip)">
      <ellipse class="cr-crt-glow" cx="612" cy="326" rx="158" ry="86" fill="url(#crDeskBlueGlow)"/>
    </g>

    <g shape-rendering="crispEdges">
      <polygon points="348,176 472,158 518,178 394,198" fill="#5b6e6c"/>
      <polygon points="348,176 394,198 394,224 348,202" fill="#2e3f42"/>
      <polygon points="394,198 518,178 518,204 394,224" fill="#3c4f51"/>
      <polygon points="366,144 468,128 506,146 404,162" fill="#6b7f7b"/>
      <polygon points="366,144 404,162 404,186 366,168" fill="#314346"/>
      <polygon points="404,162 506,146 506,170 404,186" fill="#425557"/>
      <rect class="cr-led-green" x="414" y="166" width="6" height="5" fill="#4ef28b"/>
      <rect class="cr-led-amber" x="426" y="164" width="6" height="5" fill="#f7b731"/>
      <rect class="cr-led-red" x="438" y="162" width="6" height="5" fill="#ff5252"/>
      <rect x="454" y="158" width="38" height="8" fill="#18262b"/>
      <rect x="412" y="202" width="88" height="8" fill="#1a292d"/>
    </g>

    <g shape-rendering="crispEdges">
      <polygon points="154,284 236,252 296,278 214,312" fill="#65807d"/>
      <polygon points="162,284 234,256 286,278 214,306" fill="#9db6ae"/>
      <polygon points="214,312 296,278 296,290 214,324" fill="#2a3c40"/>
      <polygon points="264,236 406,214 438,244 294,270" fill="#223338"/>
      <polygon points="268,234 402,214 430,240 294,262" fill="#394d50"/>
      {''.join(kb_keys)}
    </g>

    <g shape-rendering="crispEdges">
      <polygon points="528,158 552,158 548,200 532,200" fill="#a8bcb3"/>
      <rect x="526" y="154" width="28" height="6" fill="#d9e4dc"/>
      <polygon points="540,136 544,136 542,156 538,156" fill="#6ad4c8"/>
      <rect x="531" y="170" width="18" height="14" fill="#4f6c68"/>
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

    <g shape-rendering="crispEdges">
      <polygon points="694,116 774,104 824,124 744,138" fill="#69756d"/>
      <polygon points="694,116 744,138 744,296 694,274" fill="#2b383a"/>
      <polygon points="744,138 824,124 824,282 744,296" fill="#4f5d59"/>
      <polygon points="754,150 814,140 814,156 754,166" fill="#2c3a3b"/>
      <polygon points="760,156 808,148 808,152 760,160" fill="#131e21"/>
      <polygon points="754,174 814,164 814,180 754,190" fill="#2c3a3b"/>
      <polygon points="760,180 808,172 808,176 760,184" fill="#131e21"/>
      <polygon points="754,198 814,188 814,202 754,212" fill="#374647"/>
      <polygon points="756,232 812,222 812,227 756,237" fill="#233032"/>
      <polygon points="756,242 812,232 812,237 756,247" fill="#233032"/>
      <polygon points="756,252 812,242 812,247 756,257" fill="#233032"/>
      <polygon points="756,262 812,252 812,257 756,267" fill="#233032"/>
      <rect x="758" y="216" width="12" height="10" fill="#7c8a82"/>
      <rect class="cr-led-green" x="778" y="215" width="6" height="6" fill="#46f78b"/>
      <rect class="cr-led-amber" x="790" y="213" width="6" height="6" fill="#ffad33"/>
    </g>

    <g shape-rendering="crispEdges">
      <polygon points="586,282 652,292 678,314 606,326 574,306" fill="#25353a"/>
      <polygon points="602,262 642,270 642,302 602,296" fill="#1a262b"/>
      <polygon points="552,130 618,118 694,158 694,264 666,286 552,252" fill="#3a4c4e"/>
      <polygon points="552,130 618,118 694,158 666,174" fill="#586c6b"/>
      <polygon points="548,136 670,174 670,294 548,252" fill="#1b2930"/>
      <polygon points="554,142 664,178 664,288 554,248" fill="#121d24"/>
      <rect class="cr-led-green" x="648" y="276" width="6" height="4" fill="#3bf592"/>
    </g>

    <g transform="translate(560, 150) matrix(0.76, 0.255, 0, 0.96, 0, 0)">
      <g clip-path="url(#crScreenClip)">
        <rect x="0" y="0" width="128" height="106" fill="url(#crCrtScreenGrad)"/>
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
        <rect x="0" y="0" width="128" height="11" fill="#0d3599"/>
        <text x="6" y="8.5" font-family="'JetBrains Mono',monospace" font-size="6.8" font-weight="700" fill="#9eeeff">{esc(safe_status[:22])}</text>
        <g class="cr-code-stream" shape-rendering="crispEdges">
          {code_lines_svg}
          <g transform="translate(0, 100)">
            {code_lines_svg}
          </g>
        </g>
        <rect class="cr-cursor" x="72" y="92" width="7" height="8" fill="#ffffff"/>
      </g>
    </g>

    <g shape-rendering="crispEdges">
      <ellipse cx="708" cy="316" rx="16" ry="7" fill="#0e1920" fill-opacity="0.65"/>
      <rect x="692" y="268" width="24" height="44" fill="#c9312a"/>
      <rect x="692" y="268" width="8" height="44" fill="#e54b3c"/>
      <rect x="708" y="268" width="8" height="44" fill="#821c19"/>
      <rect x="692" y="272" width="3" height="36" fill="#73beff" fill-opacity="0.55"/>
      <polygon points="692,284 716,278 716,286 692,292" fill="#efe6d5"/>
      <rect x="694" y="264" width="20" height="5" fill="#d4ddd8"/>
      <rect x="698" y="266" width="8" height="2" fill="#5e6d6c"/>
      <polygon points="598,322 666,312 698,334 628,348" fill="#182a3b"/>
      <polygon points="628,322 652,318 660,328 636,334" fill="#2d445c"/>
      <rect x="634" y="320" width="12" height="4" fill="#5ca8ff"/>
      <polygon points="732,306 762,296 782,308 752,320" fill="#2a3d42"/>
      <polygon points="738,306 760,299 774,307 752,315" fill="#708784"/>
    </g>

    <g shape-rendering="crispEdges">
      <g class="cr-arm-left">
        <polygon points="396,262 442,248 458,282 408,298" fill="#9c221f"/>
        <polygon points="396,262 430,252 438,264 404,274" fill="#d13c30"/>
        <polygon points="380,274 404,264 410,282 384,290" fill="#d6a58e"/>
      </g>
      <polygon points="406,258 478,244 542,272 526,396 420,404 388,324" fill="#8f1e1c"/>
      <polygon points="468,248 536,272 520,384 458,368" fill="#c7342a"/>
      <polygon points="392,306 446,324 458,396 414,404" fill="#4f1215"/>
      <polygon points="446,352 520,362 514,398 442,394" fill="#3a1014"/>
      <polygon points="436,244 512,238 524,274 472,292 426,272" fill="#701819"/>
      <polygon points="446,248 506,244 514,266 472,280" fill="#b32a24"/>
      <polygon points="458,284 474,282 468,354 450,352" fill="#521417"/>
      <polygon points="518,266 544,274 538,314 518,304" fill="#4fa3ff" fill-opacity="0.82"/>
      <g class="cr-arm-right">
        <polygon points="518,274 576,294 600,312 586,328 514,314" fill="#bf3128"/>
        <polygon points="522,276 578,294 590,305 520,288" fill="#64b5ff"/>
        <polygon points="514,302 586,316 582,328 512,316" fill="#6b1819"/>
        <polygon points="576,296 592,302 588,324 572,320" fill="#232c34"/>
        <polygon points="588,304 614,308 618,324 592,326" fill="#d9aa94"/>
        <polygon points="592,304 614,308 614,314 592,310" fill="#9bd2ff"/>
      </g>
      <g class="cr-head">
        <rect x="466" y="232" width="26" height="18" fill="#232c33"/>
        <polygon points="458,184 504,178 528,200 526,238 492,250 456,236" fill="#172028"/>
        <polygon points="464,186 502,182 520,200 508,220 468,214" fill="#27343f"/>
        <polygon points="514,194 528,202 526,236 514,238" fill="#499dff"/>
        <polygon points="456,196 470,180 506,178 518,194 510,198 502,186 474,188 464,200" fill="#327db8"/>
        <rect x="454" y="200" width="14" height="24" fill="#233747"/>
        <rect x="456" y="204" width="6" height="16" fill="#4ca4e8"/>
        <rect x="514" y="204" width="12" height="22" fill="#233747"/>
        <rect x="518" y="208" width="6" height="14" fill="#6cc0ff"/>
      </g>
      <polygon points="298,312 390,288 456,356 456,506 372,534 298,456" fill="#162026"/>
      <polygon points="306,316 386,296 446,358 446,496 374,520 306,450" fill="#212e36"/>
      <polygon points="318,346 394,326 432,366 356,388" fill="#2c3d46"/>
      <polygon points="318,392 394,372 432,412 356,434" fill="#283841"/>
      <polygon points="318,438 394,418 432,458 356,480" fill="#23323a"/>
      <polygon points="298,312 390,288 394,296 306,320" fill="#4c666d"/>
      <polygon points="460,384 522,362 540,374 478,400" fill="#31414a"/>
      <polygon points="478,400 540,374 540,450 520,460 520,396 478,414" fill="#182228"/>
      <polygon points="282,386 326,372 340,386 296,402" fill="#31414a"/>
      <rect x="430" y="474" width="24" height="66" fill="#10181d"/>
      <polygon points="376,514 514,494 532,520 376,540" fill="#1a252c"/>
    </g>

    <circle class="cr-crt-glow" cx="614" cy="242" r="235" fill="url(#crMonitorSpill)"/>
    <rect x="0" y="0" width="960" height="540" fill="url(#crVignette)"/>
    <text x="18" y="524" font-family="'JetBrains Mono',monospace" font-size="11" font-weight="600" fill="#779698" fill-opacity="0.72" letter-spacing="1.4">{esc(safe_name.upper())} · LIVE CODING ROOM</text>
  </g>

  <rect x="0.75" y="0.75" width="958.5" height="538.5" rx="13.25" stroke="#22353d" stroke-width="1.5"/>
</svg>'''


def render_midnight_desk(
    image_data_uri,
    eyebrow="LATE-NIGHT BUILDER · KOLKATA",
    headline="Keep Coding. Keep Growing.",
    subtitle="Building ERA AI Agent · Crafting intelligent systems after midnight",
    handle="@sailiknanda",
    show_caption=True,
    animated=True,
):
    safe_eyebrow = esc((eyebrow or "").strip() or "LATE-NIGHT BUILDER · KOLKATA")
    safe_headline = esc((headline or "").strip() or "Keep Coding. Keep Growing.")
    safe_subtitle = esc((subtitle or "").strip() or "Building ERA AI Agent · Crafting intelligent systems after midnight")
    safe_handle = esc((handle or "").strip() or "@sailiknanda")

    badge_width = max(150, min(260, len(safe_handle) * 9.2 + 52))
    badge_x = 1156 - badge_width
    dot_x = badge_x + 22
    badge_text_x = badge_x + 38

    animation_css = (
        f"""<style>
    .md-dot {{ animation: mdAmberPulse 2.6s ease-in-out infinite; }}
    .md-dot-ring {{ transform-origin: {dot_x:.1f}px 614px; animation: mdRingExpand 2.6s ease-out infinite; }}
    @keyframes mdAmberPulse {{
      0%, 100% {{ opacity: 1; }}
      50% {{ opacity: 0.52; }}
    }}
    @keyframes mdRingExpand {{
      0% {{ transform: scale(1); opacity: 0.65; }}
      75% {{ transform: scale(2.2); opacity: 0; }}
      100% {{ transform: scale(2.2); opacity: 0; }}
    }}
    @media (prefers-reduced-motion: reduce) {{
      .md-dot, .md-dot-ring {{ animation: none !important; }}
    }}
  </style>"""
        if animated
        else ""
    )

    caption_layer = (
        f"""
    <rect x="0" y="420" width="1200" height="255" fill="url(#mdBottomScrim)"/>
    <line x1="44" y1="544" x2="1156" y2="544" stroke="url(#mdDividerGrad)" stroke-width="1"/>
    <g font-family="'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
      <text x="44" y="574" font-family="'JetBrains Mono','Fira Code',monospace" font-size="12.5" font-weight="600" fill="#f0c36d" letter-spacing="2.2">{safe_eyebrow}</text>
      <text x="44" y="614" font-family="'Space Grotesk','Inter',sans-serif" font-size="34" font-weight="700" fill="#f8fafc" letter-spacing="-0.6">{safe_headline}</text>
      <text x="44" y="642" font-size="15.5" font-weight="400" fill="#cbd5e1" fill-opacity="0.92">{safe_subtitle}</text>
    </g>
    <g>
      <rect x="{badge_x:.1f}" y="594" width="{badge_width:.1f}" height="40" rx="20" fill="#090c14" fill-opacity="0.82" stroke="#f59e0b" stroke-opacity="0.42" stroke-width="1.2"/>
      <circle class="md-dot-ring" cx="{dot_x:.1f}" cy="614" r="4.5" fill="#fbbf24" fill-opacity="0.35"/>
      <circle class="md-dot" cx="{dot_x:.1f}" cy="614" r="4.2" fill="#fbbf24"/>
      <text x="{badge_text_x:.1f}" y="619" font-family="'JetBrains Mono','Fira Code',monospace" font-size="14" font-weight="600" fill="#f5ead4" letter-spacing="0.2">{safe_handle}</text>
    </g>"""
        if show_caption
        else ""
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" fill="none" role="img" aria-label="{safe_headline} — {safe_handle} late-night developer desk showcase">
  {animation_css}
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
    <image href="{esc(image_data_uri)}" x="0" y="0" width="1200" height="675" preserveAspectRatio="xMidYMid slice"/>
    {caption_layer}
  </g>

  <rect x="0.75" y="0.75" width="1198.5" height="673.5" rx="23.25" stroke="url(#mdBorderGrad)" stroke-width="1.5"/>
</svg>'''


def write_midnight_desk_svg(out_dir, handle="@sailiknanda"):
    for candidate in (
        out_dir / "midnight-desk.png",
        out_dir / "midnight-desk.jpg",
        Path("public/assets/custom-profile/midnight-desk.jpg"),
    ):
        if candidate.exists() and candidate.stat().st_size > 0:
            raw = candidate.read_bytes()
            mime = "image/png" if raw[:4] == b"\x89PNG" else "image/jpeg"
            uri = f"data:{mime};base64,{base64.b64encode(raw).decode()}"
            (out_dir / "midnight-desk.svg").write_text(
                render_midnight_desk(uri, handle=handle),
                encoding="utf-8",
            )
            return


def render_hero_title(name="Sailik Nanda"):
    safe_name = esc((name or "").strip() or "Sailik Nanda")
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="148" viewBox="0 0 960 148" fill="none" role="img" aria-label="Hey I'm {safe_name}">
  <style>
    .ht-word {{ animation: htFloat 3.6s ease-in-out infinite; }}
    @keyframes htFloat {{
      0%, 100% {{ transform: translateY(0px); }}
      50% {{ transform: translateY(-3.5px); }}
    }}
    .ht-wave {{ transform-origin: 18px 20px; animation: htWaveTilt 2.8s ease-in-out infinite; }}
    @keyframes htWaveTilt {{
      0%, 100% {{ transform: rotate(0deg) scale(1); }}
      25% {{ transform: rotate(-7deg) scale(1.06); }}
      60% {{ transform: rotate(6deg) scale(1.06); }}
    }}
    .ht-sub {{ animation: htSubGlow 3.2s ease-in-out infinite; }}
    @keyframes htSubGlow {{
      0%, 100% {{ opacity: 0.82; }}
      50% {{ opacity: 1; }}
    }}
    @media (prefers-reduced-motion: reduce) {{
      .ht-word, .ht-wave, .ht-sub {{ animation: none !important; }}
    }}
  </style>
  <defs>
    <linearGradient id="htTextGrad" x1="80" y1="0" x2="880" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#36d1dc"/>
      <stop offset="26%" stop-color="#60a5fa"/>
      <stop offset="52%" stop-color="#c084fc"/>
      <stop offset="76%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#36d1dc"/>
      <animate attributeName="x1" values="-360;960;-360" dur="5.2s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="240;1560;240" dur="5.2s" repeatCount="indefinite"/>
    </linearGradient>
    <linearGradient id="htUnderlineGrad" x1="120" y1="0" x2="840" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
      <stop offset="0%" stop-color="#ff512f"/>
      <stop offset="30%" stop-color="#f09819"/>
      <stop offset="60%" stop-color="#36d1dc"/>
      <stop offset="85%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#ff512f"/>
      <animate attributeName="x1" values="-200;960;-200" dur="4.2s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="260;1420;260" dur="4.2s" repeatCount="indefinite"/>
    </linearGradient>
    <filter id="htGlow" x="-10%" y="-25%" width="120%" height="160%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <g class="ht-word">
    <text x="274" y="76" text-anchor="end" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" fill-opacity="0.34" filter="url(#htGlow)" letter-spacing="-1.2">Hey</text>
    <text x="352" y="76" text-anchor="start" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" fill-opacity="0.34" filter="url(#htGlow)" letter-spacing="-1.2">I'm {safe_name}</text>
    <text x="274" y="76" text-anchor="end" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" letter-spacing="-1.2">Hey</text>
    <text x="352" y="76" text-anchor="start" font-family="'Space Grotesk','Segoe UI','Trebuchet MS',system-ui,sans-serif" font-size="56" font-weight="800" fill="url(#htTextGrad)" letter-spacing="-1.2">I'm {safe_name}</text>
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
</svg>'''


def load_luxury_font_face_css():
    fonts_path = Path(__file__).resolve().parent / "luxury_fonts.json"
    if not fonts_path.exists():
        return ""
    data = json.loads(fonts_path.read_text(encoding="utf-8"))
    parts = []
    if data.get("cinzel"):
        parts.append(
            "@font-face{font-family:'LuxuryDisplay';font-style:normal;font-weight:600 700;"
            f'src:url("data:font/woff2;base64,{data["cinzel"]}") format(\'woff2\');}}'
        )
    if data.get("parisienne"):
        parts.append(
            "@font-face{font-family:'LuxuryScript';font-style:normal;font-weight:400;"
            f'src:url("data:font/woff2;base64,{data["parisienne"]}") format(\'woff2\');}}'
        )
    if data.get("jakarta"):
        parts.append(
            "@font-face{font-family:'LuxurySans';font-style:normal;font-weight:400 700;"
            f'src:url("data:font/woff2;base64,{data["jakarta"]}") format(\'woff2\');}}'
        )
    return "\n".join(parts)


NEON = "#00f0ff"
NEON_CORE = "#e6feff"
NEON_SOFT = "#7cf7ff"
NEON_EXTRUDE = ("#021b29", "#042d42", "#06415e", "#095980", "#0d76a8")
NEON_BG = "#04070f"
NEON_SLAB_FACE = "#080e1c"
NEON_SLAB_SIDE = "#041626"
NEON_SLAB_BOTTOM = "#020b14"
NEON_MUTED = "#b8d7e8"
NEON_BODY = "#e6f4fc"


def build_neon_filters(prefix):
    return f'''    <filter id="{prefix}NeonWide" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1040" height="800">
      <feGaussianBlur stdDeviation="8" result="wideBlur"/>
    </filter>
    <filter id="{prefix}NeonTight" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1040" height="800">
      <feGaussianBlur stdDeviation="2.4" result="tightBlur"/>
      <feMerge><feMergeNode in="tightBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="{prefix}NeonSubtle" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1040" height="800">
      <feGaussianBlur stdDeviation="1.8" result="softBlur"/>
      <feMerge><feMergeNode in="softBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>'''


def render_3d_neon_title(
    text,
    x,
    y,
    font_size,
    letter_spacing,
    wide_filter,
    tight_filter,
    depth=5,
    step_x=0.52,
    step_y=1.02,
    pulse_cls=None,
    text_anchor=None,
    class_name=None,
    stroke_width=None,
):
    d = max(2, min(depth, len(NEON_EXTRUDE)))
    rim = stroke_width if stroke_width is not None else (0.95 if font_size >= 30 else 0.7)
    anchor_attr = f' text-anchor="{text_anchor}"' if text_anchor else ""
    font_attrs = (
        f"font-family=\"'LuxuryDisplay','Cinzel','Bodoni Moda','Georgia',serif\" "
        f'font-size="{font_size}" font-weight="700" letter-spacing="{letter_spacing}"{anchor_attr}'
    )
    pulse_attr = f' class="{pulse_cls}"' if pulse_cls else ""
    layers = [
        f'<text{pulse_attr} x="{x}" y="{y}" {font_attrs} fill="{NEON}" stroke="{NEON}" stroke-width="{rim * 3.2:.2f}" opacity="0.68" filter="url(#{wide_filter})">{text}</text>'
    ]
    for i in range(d, 0, -1):
        dx = x + i * step_x
        dy = y + i * step_y
        idx = min(len(NEON_EXTRUDE) - 1, max(0, round(((d - i) / max(1, d - 1)) * (len(NEON_EXTRUDE) - 1))))
        layers.append(f'<text x="{dx:.2f}" y="{dy:.2f}" {font_attrs} fill="{NEON_EXTRUDE[idx]}">{text}</text>')
    layers.append(
        f'<text x="{x}" y="{y}" {font_attrs} fill="{NEON}" stroke="{NEON}" stroke-width="{rim * 1.9:.2f}" opacity="0.92" filter="url(#{tight_filter})">{text}</text>'
    )
    layers.append(
        f'<text x="{x}" y="{y}" {font_attrs} fill="{NEON_CORE}" stroke="{NEON}" stroke-width="{rim:.2f}" paint-order="stroke fill">{text}</text>'
    )
    cls_attr = f' class="{class_name}"' if class_name else ""
    return f"<g{cls_attr}>{''.join(layers)}</g>"


def render_neon_script(text, x, y, font_size, tight_filter, text_anchor=None):
    anchor_attr = f' text-anchor="{text_anchor}"' if text_anchor else ""
    font_attrs = f"font-family=\"'LuxuryScript','Parisienne',cursive\" font-size=\"{font_size}\" letter-spacing=\"0.4\"{anchor_attr}"
    return (
        f'<g><text x="{x}" y="{y}" {font_attrs} fill="{NEON}" stroke="{NEON}" stroke-width="1.6" opacity="0.72" filter="url(#{tight_filter})">{text}</text>'
        f'<text x="{x}" y="{y}" {font_attrs} fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.45" paint-order="stroke fill">{text}</text></g>'
    )


def render_3d_neon_slab(x, y, w, h, glow_filter, depth=6, rx=14):
    x2, y2 = x + w, y + h
    shadow = f'<rect x="{x + depth + 2}" y="{y + depth + 4}" width="{w}" height="{h}" rx="{rx}" fill="#010205" fill-opacity="0.72"/>'
    bottom = (
        f'<path d="M {x + rx} {y2} L {x2 - rx} {y2} Q {x2} {y2} {x2} {y2 - rx} '
        f'L {x2 + depth} {y2 - rx + depth} Q {x2 + depth} {y2 + depth} {x2 - rx + depth} {y2 + depth} '
        f'L {x + rx + depth} {y2 + depth} Q {x + depth} {y2 + depth} {x + rx} {y2} Z" '
        f'fill="{NEON_SLAB_BOTTOM}" stroke="{NEON}" stroke-opacity="0.34" stroke-width="0.9"/>'
    )
    side = (
        f'<path d="M {x2} {y + rx} L {x2 + depth} {y + rx + depth} L {x2 + depth} {y2 - rx + depth} L {x2} {y2 - rx} Z" '
        f'fill="{NEON_SLAB_SIDE}" stroke="{NEON}" stroke-opacity="0.42" stroke-width="0.9"/>'
    )
    face = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{NEON_SLAB_FACE}" stroke="{NEON}" stroke-opacity="0.42" stroke-width="1.2"/>'
    tube = (
        f'<line x1="{x + rx + 6}" y1="{y + 1.25}" x2="{x2 - rx - 6}" y2="{y + 1.25}" stroke="{NEON}" stroke-width="2" stroke-linecap="round" filter="url(#{glow_filter})"/>'
        f'<line x1="{x + rx + 10}" y1="{y + 1.25}" x2="{x2 - rx - 10}" y2="{y + 1.25}" stroke="{NEON_CORE}" stroke-opacity="0.88" stroke-width="0.75" stroke-linecap="round"/>'
    )
    return shadow + bottom + side + face + tube


def render_luxury_neon_frame(w, h, glow_filter):
    m, f = 11, 18
    return f'''  <rect x="1.2" y="1.2" width="{w - 2.4}" height="{h - 2.4}" rx="23" stroke="{NEON}" stroke-opacity="0.68" stroke-width="1.5" filter="url(#{glow_filter})"/>
  <rect x="{m}" y="{m}" width="{w - m * 2}" height="{h - m * 2}" rx="15" stroke="{NEON}" stroke-opacity="0.28" stroke-width="0.9"/>
  <g stroke="{NEON}" stroke-opacity="0.85" stroke-width="1.2" fill="none">
    <path d="M {m + 14} {m + 2} L {m + 14} {m + f} M {m + 2} {m + 14} L {m + f} {m + 14}"/>
    <path d="M {w - m - 14} {m + 2} L {w - m - 14} {m + f} M {w - m - 2} {m + 14} L {w - m - f} {m + 14}"/>
    <path d="M {m + 14} {h - m - 2} L {m + 14} {h - m - f} M {m + 2} {h - m - 14} L {m + f} {h - m - 14}"/>
    <path d="M {w - m - 14} {h - m - 2} L {w - m - 14} {h - m - f} M {w - m - 2} {h - m - 14} L {w - m - f} {h - m - 14}"/>
  </g>
  <g fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9" filter="url(#{glow_filter})">
    <polygon points="{m + 14},{m + 10.5} {m + 17.5},{m + 14} {m + 14},{m + 17.5} {m + 10.5},{m + 14}"/>
    <polygon points="{w - m - 14},{m + 10.5} {w - m - 10.5},{m + 14} {w - m - 14},{m + 17.5} {w - m - 17.5},{m + 14}"/>
    <polygon points="{m + 14},{h - m - 17.5} {m + 17.5},{h - m - 14} {m + 14},{h - m - 10.5} {m + 10.5},{h - m - 14}"/>
    <polygon points="{w - m - 14},{h - m - 17.5} {w - m - 10.5},{h - m - 14} {w - m - 14},{h - m - 10.5} {w - m - 17.5},{h - m - 14}"/>
  </g>'''


def render_perspective_grid(w, h):
    hy = round(h * 0.62)
    cx = w / 2
    lines = [
        f'<line x1="{cx + dx * 0.28}" y1="{hy}" x2="{cx + dx}" y2="{h}" stroke="{NEON}" stroke-opacity="0.08" stroke-width="0.8"/>'
        for dx in (-760, -540, -350, -180, 0, 180, 350, 540, 760)
    ]
    for frac in (0.68, 0.76, 0.84, 0.92):
        lines.append(f'<line x1="20" y1="{round(h * frac)}" x2="{w - 20}" y2="{round(h * frac)}" stroke="{NEON}" stroke-opacity="0.06" stroke-width="0.75"/>')
    return f'<g aria-hidden="true">{"".join(lines)}</g>'


def render_3d_neon_crest(cx, cy, r, label, prefix, glow_filter):
    ir = r * 0.56
    return f'''  <g>
    <circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{NEON}" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="4 5"/>
    <g class="{prefix}-orbit-cw" style="transform-origin:{cx}px {cy}px">
      <ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{r * 0.42:.1f}" fill="none" stroke="{NEON}" stroke-opacity="0.78" stroke-width="1.25" filter="url(#{glow_filter})"/>
      <circle cx="{cx + r}" cy="{cy}" r="2.8" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="1"/>
    </g>
    <g class="{prefix}-orbit-ccw" style="transform-origin:{cx}px {cy}px">
      <ellipse cx="{cx}" cy="{cy}" rx="{r * 0.42:.1f}" ry="{r}" fill="none" stroke="{NEON}" stroke-opacity="0.52" stroke-width="1.1"/>
      <circle cx="{cx}" cy="{cy - r}" r="2.5" fill="{NEON}"/>
    </g>
    <g class="{prefix}-gem-float" style="transform-origin:{cx}px {cy}px">
      <polygon points="{cx},{cy - ir} {cx + ir * 0.72},{cy} {cx},{cy + ir * 0.28}" fill="{NEON}" fill-opacity="0.32"/>
      <polygon points="{cx},{cy - ir} {cx - ir * 0.72},{cy} {cx},{cy + ir * 0.28}" fill="{NEON}" fill-opacity="0.18"/>
      <polygon points="{cx - ir * 0.72},{cy} {cx},{cy + ir * 0.28} {cx},{cy + ir}" fill="{NEON}" fill-opacity="0.12"/>
      <polygon points="{cx + ir * 0.72},{cy} {cx},{cy + ir * 0.28} {cx},{cy + ir}" fill="{NEON}" fill-opacity="0.24"/>
      <polygon points="{cx},{cy - ir} {cx + ir * 0.72},{cy} {cx},{cy + ir} {cx - ir * 0.72},{cy}" fill="none" stroke="{NEON_CORE}" stroke-width="1.15" filter="url(#{glow_filter})"/>
      <line x1="{cx}" y1="{cy - ir}" x2="{cx}" y2="{cy + ir}" stroke="{NEON}" stroke-opacity="0.85" stroke-width="0.9"/>
      <line x1="{cx - ir * 0.72}" y1="{cy}" x2="{cx + ir * 0.72}" y2="{cy}" stroke="{NEON}" stroke-opacity="0.85" stroke-width="0.9"/>
    </g>
    <text x="{cx}" y="{cy + r + 19}" text-anchor="middle" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11" font-weight="700" fill="{NEON_SOFT}" letter-spacing="1.8" filter="url(#{glow_filter})">{esc(label)}</text>
  </g>'''


def render_about_bio(
    name="Sailik Nanda",
    tagline="B.Tech Student · AI Agent Builder · West Bengal, India",
    status_pill="ERA · ACTIVE",
):
    raw_name = (name or "").strip() or "Sailik Nanda"
    safe_name = esc(raw_name)
    title_text = esc(f"ABOUT {raw_name.upper()}")
    title_size = 34 if len(raw_name) > 16 else (38 if len(raw_name) > 13 else 42)
    safe_tagline = esc((tagline or "").strip() or "B.Tech Student · AI Agent Builder · West Bengal, India")
    safe_pill = esc(((status_pill or "").strip() or "ERA · ACTIVE").upper())
    font_css = load_luxury_font_face_css()

    title_3d = render_3d_neon_title(
        title_text, 42, 112, title_size, 2.2, "abNeonWide", "abNeonTight",
        depth=5, step_x=0.52, step_y=1.02, pulse_cls="ab-neon-pulse", class_name="ab-3d-title",
    )

    slabs = [
        (42, 176, "EDUCATION", "B.Tech, MAKAUT — Information Technology", "ab-slab-1"),
        (492, 176, "BUILDING", "ERA — Jarvis-inspired personal AI Agent", "ab-slab-2"),
        (42, 278, "FOCUS", "AI Agents &amp; Voice-Based Interaction", "ab-slab-3"),
        (492, 278, "BASED IN", "West Bengal, India", "ab-slab-4"),
    ]
    slabs_svg = "".join(
        f'<g class="{cls}">'
        + render_3d_neon_slab(sx, sy, 420, 82, "abNeonSubtle", depth=6, rx=13)
        + f'<polygon points="{sx + 22},{sy + 23} {sx + 26.5},{sy + 27.5} {sx + 22},{sy + 32} {sx + 17.5},{sy + 27.5}" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9" filter="url(#abNeonSubtle)"/>'
        + f'<text x="{sx + 36}" y="{sy + 32}" font-family="\'LuxurySans\',\'Plus Jakarta Sans\',sans-serif" font-size="12" font-weight="700" fill="{NEON}" letter-spacing="1.8">{lbl}</text>'
        + f'<text x="{sx + 22}" y="{sy + 62}" font-family="\'LuxurySans\',\'Plus Jakarta Sans\',sans-serif" font-size="17" font-weight="600" fill="#ffffff" letter-spacing="-0.1">{val}</text>'
        + "</g>"
        for sx, sy, lbl, val, cls in slabs
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="672" viewBox="0 0 960 672" fill="none" role="img" aria-label="About {safe_name} — 3D Neon Animated Profile Showcase">
  <style>
    {font_css}
    .ab-3d-title {{ animation: ab3dFloat 5.2s ease-in-out infinite; }}
    @keyframes ab3dFloat {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-4px); }} }}
    .ab-neon-pulse {{ animation: abNeonPulse 3.4s ease-in-out infinite; }}
    @keyframes abNeonPulse {{ 0%, 100% {{ opacity: 0.48; }} 50% {{ opacity: 0.92; }} }}
    .ab-script-glow {{ animation: abScriptBreath 4.2s ease-in-out infinite; }}
    @keyframes abScriptBreath {{ 0%, 100% {{ opacity: 0.88; transform: translateX(0px); }} 50% {{ opacity: 1; transform: translateX(3px); }} }}
    .ab-slab-1 {{ animation: abSlabFloat 5.0s ease-in-out 0s infinite; }}
    .ab-slab-2 {{ animation: abSlabFloat 5.0s ease-in-out 0.65s infinite; }}
    .ab-slab-3 {{ animation: abSlabFloat 5.0s ease-in-out 1.3s infinite; }}
    .ab-slab-4 {{ animation: abSlabFloat 5.0s ease-in-out 1.95s infinite; }}
    @keyframes abSlabFloat {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-4px); }} }}
    .ab-line {{ animation: abLineGlide 5.2s ease-in-out infinite; }}
    .ab-line-1 {{ animation-delay: 0s; }} .ab-line-2 {{ animation-delay: 0.48s; }}
    .ab-line-3 {{ animation-delay: 0.96s; }} .ab-line-4 {{ animation-delay: 1.44s; }} .ab-line-5 {{ animation-delay: 1.92s; }}
    @keyframes abLineGlide {{ 0%, 100% {{ transform: translateX(0px); }} 50% {{ transform: translateX(5px); }} }}
    .ab-orbit-cw {{ animation: abSpinCw 16s linear infinite; }}
    .ab-orbit-ccw {{ animation: abSpinCcw 22s linear infinite; }}
    .ab-gem-float {{ animation: abGemBob 3.8s ease-in-out infinite; }}
    @keyframes abSpinCw {{ from {{ transform: rotate(0deg); }} to {{ transform: rotate(360deg); }} }}
    @keyframes abSpinCcw {{ from {{ transform: rotate(360deg); }} to {{ transform: rotate(0deg); }} }}
    @keyframes abGemBob {{ 0%, 100% {{ transform: translateY(0px) scale(1); }} 50% {{ transform: translateY(-3px) scale(1.06); }} }}
    @media (prefers-reduced-motion: reduce) {{
      .ab-3d-title, .ab-neon-pulse, .ab-script-glow, .ab-slab-1, .ab-slab-2, .ab-slab-3, .ab-slab-4,
      .ab-line, .ab-orbit-cw, .ab-orbit-ccw, .ab-gem-float {{ animation: none !important; }}
    }}
  </style>
  <defs>
    <clipPath id="abOuterClip"><rect x="0" y="0" width="960" height="672" rx="24"/></clipPath>
    <radialGradient id="abWallGlow" cx="310" cy="96" r="420" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="{NEON}" stop-opacity="0.13"/><stop offset="100%" stop-color="{NEON}" stop-opacity="0"/>
    </radialGradient>
{build_neon_filters("ab")}
  </defs>
  <g clip-path="url(#abOuterClip)">
    <rect x="0" y="0" width="960" height="672" fill="{NEON_BG}"/>
    <rect x="0" y="0" width="960" height="672" fill="url(#abWallGlow)"/>
    {render_perspective_grid(960, 672)}
    <g class="ab-script-glow">
      {render_neon_script("The Story Behind", 44, 60, 29, "abNeonTight")}
      <line x1="262" y1="52" x2="380" y2="52" stroke="{NEON}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#abNeonSubtle)"/>
      <polygon points="386,48.5 390,52 386,55.5 382,52" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.8" filter="url(#abNeonSubtle)"/>
    </g>
    {title_3d}
    <text x="44" y="149" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="500" fill="{NEON_MUTED}" letter-spacing="0.4">{safe_tagline}</text>
    {render_3d_neon_crest(858, 86, 34, safe_pill, "ab", "abNeonSubtle")}
    {slabs_svg}
    <line x1="42" y1="384" x2="912" y2="384" stroke="{NEON}" stroke-opacity="0.62" stroke-width="1.5" filter="url(#abNeonSubtle)"/>
    <circle cx="477" cy="384" r="3.4" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="1.2" filter="url(#abNeonTight)">
      <animate attributeName="cx" values="56;898;56" dur="5.4s" repeatCount="indefinite"/>
    </circle>
    {render_3d_neon_slab(42, 404, 870, 226, "abNeonSubtle", depth=7, rx=16)}
    <g font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="17" font-weight="500">
      <g class="ab-line ab-line-1"><polygon points="74,436 79,441 74,446 69,441" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9" filter="url(#abNeonSubtle)"/><text x="94" y="447" fill="{NEON_BODY}">B.Tech Student (<tspan fill="{NEON_SOFT}" font-weight="700">MAKAUT</tspan>), specializing in <tspan fill="#ffffff" font-weight="700">Information Technology</tspan></text></g>
      <g class="ab-line ab-line-2"><polygon points="74,478 79,483 74,488 69,483" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9" filter="url(#abNeonSubtle)"/><text x="94" y="489" fill="{NEON_BODY}">Architecting <tspan fill="{NEON_SOFT}" font-weight="700">ERA</tspan> — a <tspan fill="#ffffff" font-weight="700">personal AI agent</tspan> with voice &amp; autonomous tools</text></g>
      <g class="ab-line ab-line-3"><polygon points="74,520 79,525 74,530 69,525" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9" filter="url(#abNeonSubtle)"/><text x="94" y="531" fill="{NEON_BODY}">Exploring <tspan fill="{NEON_SOFT}" font-weight="700">AI Models</tspan>, <tspan fill="{NEON_SOFT}" font-weight="700">AI Configuration</tspan> &amp; <tspan fill="#ffffff" font-weight="700">voice-first workflows</tspan></text></g>
      <g class="ab-line ab-line-4"><polygon points="74,562 79,567 74,572 69,567" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9" filter="url(#abNeonSubtle)"/><text x="94" y="573" fill="{NEON_BODY}">Based in <tspan fill="{NEON_SOFT}" font-weight="700">West Bengal, India</tspan> — <tspan fill="#ffffff" font-weight="700">coding dreams into digital life</tspan></text></g>
      <g class="ab-line ab-line-5"><polygon points="74,604 79,609 74,614 69,609" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9" filter="url(#abNeonSubtle)"/><text x="94" y="615" fill="{NEON_BODY}">Maintaining <tspan fill="{NEON_SOFT}" font-weight="700">Finera</tspan>, <tspan fill="{NEON_SOFT}" font-weight="700">Aurora VidGrab</tspan> &amp; <tspan fill="{NEON_SOFT}" font-weight="700">ERA System Prompts</tspan></text></g>
    </g>
  </g>
{render_luxury_neon_frame(960, 672, "abNeonSubtle")}
</svg>'''


def render_projects_showcase():
    font_css = load_luxury_font_face_css()
    main_3d = render_3d_neon_title(
        "FEATURED &amp; PUBLIC PROJECTS", 42, 108, 36, 1.8, "psNeonWide", "psNeonTight",
        depth=5, step_x=0.48, step_y=0.96, pulse_cls="ps-neon-pulse", class_name="ps-3d-title",
    )
    era_3d = render_3d_neon_title(
        "ERA : PERSONAL AI AGENT", 68, 254, 32, 1.5, "psNeonWide", "psNeonTight",
        depth=4, step_x=0.44, step_y=0.88, pulse_cls="ps-neon-pulse",
    )
    finera_3d = render_3d_neon_title("FINERA", 64, 496, 25, 1.8, "psNeonWide", "psNeonTight", depth=3, step_x=0.4, step_y=0.82)
    aurora_3d = render_3d_neon_title("AURORA VIDGRAB", 364, 496, 21, 1.1, "psNeonWide", "psNeonTight", depth=3, step_x=0.38, step_y=0.78)
    prompts_3d = render_3d_neon_title("ERA PROMPTS", 664, 496, 23, 1.4, "psNeonWide", "psNeonTight", depth=3, step_x=0.4, step_y=0.82)

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="712" viewBox="0 0 960 712" fill="none" role="img" aria-label="Featured Project ERA and Public Projects — 3D Neon Animated Showcase">
  <style>
    {font_css}
    .ps-3d-title {{ animation: ps3dFloat 5.4s ease-in-out infinite; }}
    @keyframes ps3dFloat {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-4px); }} }}
    .ps-neon-pulse {{ animation: psNeonPulse 3.6s ease-in-out infinite; }}
    @keyframes psNeonPulse {{ 0%, 100% {{ opacity: 0.48; }} 50% {{ opacity: 0.92; }} }}
    .ps-era-stage {{ animation: psStageBreath 6s ease-in-out infinite; }}
    @keyframes psStageBreath {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-3px); }} }}
    .ps-card-float-1 {{ animation: psFloat 4.8s ease-in-out 0s infinite; }}
    .ps-card-float-2 {{ animation: psFloat 4.8s ease-in-out 0.8s infinite; }}
    .ps-card-float-3 {{ animation: psFloat 4.8s ease-in-out 1.6s infinite; }}
    @keyframes psFloat {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-5.5px); }} }}
    .ps-orbit-cw {{ animation: psSpinCw 15s linear infinite; }}
    .ps-orbit-ccw {{ animation: psSpinCcw 21s linear infinite; }}
    .ps-gem-float {{ animation: psGemBob 3.6s ease-in-out infinite; }}
    .ps-core-spin {{ animation: psSpinCw 18s linear infinite; }}
    .ps-core-ring {{ animation: psSpinCcw 12s linear infinite; }}
    @keyframes psSpinCw {{ from {{ transform: rotate(0deg); }} to {{ transform: rotate(360deg); }} }}
    @keyframes psSpinCcw {{ from {{ transform: rotate(360deg); }} to {{ transform: rotate(0deg); }} }}
    @keyframes psGemBob {{ 0%, 100% {{ transform: translateY(0px) scale(1); }} 50% {{ transform: translateY(-3.5px) scale(1.06); }} }}
    @media (prefers-reduced-motion: reduce) {{
      .ps-3d-title, .ps-neon-pulse, .ps-era-stage, .ps-card-float-1, .ps-card-float-2, .ps-card-float-3,
      .ps-orbit-cw, .ps-orbit-ccw, .ps-gem-float, .ps-core-spin, .ps-core-ring {{ animation: none !important; }}
    }}
  </style>
  <defs>
    <clipPath id="psClip"><rect x="0" y="0" width="960" height="712" rx="24"/></clipPath>
    <radialGradient id="psWallGlow" cx="320" cy="110" r="440" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="{NEON}" stop-opacity="0.13"/><stop offset="100%" stop-color="{NEON}" stop-opacity="0"/>
    </radialGradient>
{build_neon_filters("ps")}
  </defs>
  <g clip-path="url(#psClip)">
    <rect x="0" y="0" width="960" height="712" fill="{NEON_BG}"/>
    <rect x="0" y="0" width="960" height="712" fill="url(#psWallGlow)"/>
    {render_perspective_grid(960, 712)}
    <g>
      {render_neon_script("Curated Works", 44, 56, 29, "psNeonTight")}
      <line x1="226" y1="48" x2="354" y2="48" stroke="{NEON}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#psNeonSubtle)"/>
      <polygon points="360,44.5 364,48 360,51.5 356,48" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.8" filter="url(#psNeonSubtle)"/>
    </g>
    {main_3d}
    <text x="44" y="143" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="500" fill="{NEON_MUTED}" letter-spacing="0.4">Flagship AI Architecture · Three Open-Source Repositories</text>
    {render_3d_neon_crest(866, 84, 32, "04 WORKS", "ps", "psNeonSubtle")}
    <g class="ps-era-stage">
      {render_3d_neon_slab(42, 168, 870, 222, "psNeonSubtle", depth=7, rx=16)}
      {render_neon_script("Flagship Creation", 68, 205, 25, "psNeonSubtle")}
      <line x1="248" y1="198" x2="342" y2="198" stroke="{NEON}" stroke-opacity="0.58" stroke-width="1"/>
      <text x="720" y="202" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="{NEON}" letter-spacing="1.6" filter="url(#psNeonSubtle)">ACTIVE · VOICE-BASED AI</text>
      {era_3d}
      <text x="68" y="294" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="16.5" font-weight="500" fill="{NEON_BODY}">A long-term <tspan fill="{NEON_SOFT}" font-weight="700">Jarvis-inspired</tspan> AI Agent built for <tspan fill="#ffffff" font-weight="700">voice interaction</tspan> &amp; <tspan fill="{NEON_SOFT}" font-weight="700">agentic execution</tspan>.</text>
      <text x="68" y="321" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="400" fill="{NEON_MUTED}">Autonomous ecosystem: email, documents, presentations, image synthesis &amp; object detection.</text>
      <line x1="68" y1="341" x2="720" y2="341" stroke="{NEON}" stroke-opacity="0.34" stroke-width="1"/>
      <text x="68" y="367" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12.5" font-weight="700" fill="{NEON_SOFT}" letter-spacing="1.2">Node.js  ·  Electron  ·  TypeScript  ·  LLM  ·  Voice AI</text>
      <g>
        <circle cx="822" cy="279" r="56" fill="none" stroke="{NEON}" stroke-opacity="0.22" stroke-width="1"/>
        <g class="ps-core-spin" style="transform-origin:822px 279px">
          <polygon points="822,231 863,255 863,303 822,327 781,303 781,255" fill="none" stroke="{NEON}" stroke-opacity="0.82" stroke-width="1.35" filter="url(#psNeonSubtle)"/>
          <line x1="822" y1="231" x2="822" y2="279" stroke="{NEON}" stroke-opacity="0.55" stroke-width="0.95"/>
          <line x1="863" y1="255" x2="822" y2="279" stroke="{NEON}" stroke-opacity="0.55" stroke-width="0.95"/>
          <line x1="781" y1="255" x2="822" y2="279" stroke="{NEON}" stroke-opacity="0.55" stroke-width="0.95"/>
          <line x1="822" y1="327" x2="822" y2="279" stroke="{NEON}" stroke-opacity="0.55" stroke-width="0.95"/>
        </g>
        <g class="ps-core-ring" style="transform-origin:822px 279px">
          <ellipse cx="822" cy="279" rx="50" ry="20" fill="none" stroke="{NEON}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#psNeonSubtle)"/>
          <circle cx="872" cy="279" r="3" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.9"/>
          <circle cx="772" cy="279" r="2.5" fill="{NEON}"/>
        </g>
        <polygon points="822,261 838,279 822,297 806,279" fill="{NEON_BG}" stroke="{NEON_CORE}" stroke-width="1.2" filter="url(#psNeonSubtle)"/>
        <text x="822" y="283" text-anchor="middle" font-family="'LuxuryDisplay','Cinzel',serif" font-size="11.5" font-weight="700" fill="{NEON_CORE}" letter-spacing="1.4">ERA</text>
      </g>
    </g>
    <g class="ps-card-float-1">
      {render_3d_neon_slab(42, 416, 276, 252, "psNeonSubtle", depth=6, rx=15)}
      {render_neon_script("No. 01", 64, 454, 24, "psNeonSubtle")}
      <text x="296" y="451" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11.5" font-weight="700" fill="{NEON}" letter-spacing="1.4">ANDROID APP</text>
      {finera_3d}
      <line x1="64" y1="514" x2="294" y2="514" stroke="{NEON}" stroke-opacity="0.38" stroke-width="1"/>
      <text x="64" y="546" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}">An <tspan fill="{NEON_SOFT}" font-weight="700">offline-first</tspan> Android</text>
      <text x="64" y="572" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}">finance tracker built</text>
      <text x="64" y="598" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}">with <tspan fill="#ffffff" font-weight="700">zero backend</tspan>.</text>
      <text x="64" y="644" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="{NEON}" letter-spacing="0.8">Android · React · Capacitor</text>
    </g>
    <g class="ps-card-float-2">
      {render_3d_neon_slab(342, 416, 276, 252, "psNeonSubtle", depth=6, rx=15)}
      {render_neon_script("No. 02", 364, 454, 24, "psNeonSubtle")}
      <text x="596" y="451" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11.5" font-weight="700" fill="{NEON}" letter-spacing="1.4">MEDIA UTILITY</text>
      {aurora_3d}
      <line x1="364" y1="514" x2="594" y2="514" stroke="{NEON}" stroke-opacity="0.38" stroke-width="1"/>
      <text x="364" y="546" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}">A <tspan fill="{NEON_SOFT}" font-weight="700">cross-platform</tspan> video</text>
      <text x="364" y="572" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}">&amp; audio downloader for</text>
      <text x="364" y="598" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}"><tspan fill="#ffffff" font-weight="700">1,750+ web sites</tspan>.</text>
      <text x="364" y="644" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="{NEON}" letter-spacing="0.8">JavaScript · Cross-platform</text>
    </g>
    <g class="ps-card-float-3">
      {render_3d_neon_slab(642, 416, 276, 252, "psNeonSubtle", depth=6, rx=15)}
      {render_neon_script("No. 03", 664, 454, 24, "psNeonSubtle")}
      <text x="896" y="451" text-anchor="end" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="11.5" font-weight="700" fill="{NEON}" letter-spacing="1.4">PROMPT ENGINE</text>
      {prompts_3d}
      <line x1="664" y1="514" x2="894" y2="514" stroke="{NEON}" stroke-opacity="0.38" stroke-width="1"/>
      <text x="664" y="546" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}"><tspan fill="{NEON_SOFT}" font-weight="700">Mood-based</tspan> system</text>
      <text x="664" y="572" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}">prompts for <tspan fill="#ffffff" font-weight="700">ERA AI</tspan></text>
      <text x="664" y="598" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="15.5" font-weight="500" fill="{NEON_BODY}">with <tspan fill="{NEON_SOFT}" font-weight="700">20 preset moods</tspan>.</text>
      <text x="664" y="644" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="12" font-weight="700" fill="{NEON}" letter-spacing="0.8">System Prompts · ERA AI</text>
    </g>
  </g>
{render_luxury_neon_frame(960, 712, "psNeonSubtle")}
</svg>'''


def render_skills_showcase():
    font_css = load_luxury_font_face_css()
    main_3d = render_3d_neon_title(
        "SKILLS &amp; TECH STACK", 42, 110, 42, 2.2, "skNeonWide", "skNeonTight",
        depth=5, step_x=0.52, step_y=1.02, pulse_cls="sk-neon-pulse", class_name="sk-3d-title",
    )
    core_skills = [
        ("Py", "Python", "Core Language"),
        ("Pt", "PyTorch", "Deep Learning"),
        ("Js", "JavaScript", "Web & Runtime"),
        ("Re", "React", "UI Architecture"),
        ("Nd", "Node.js", "Backend & Agents"),
        ("Gt", "Git", "Version Control"),
        ("Gh", "GitHub", "Open Source"),
        ("Lx", "Linux", "Systems & Shell"),
        ("Vs", "VS Code", "Dev Environment"),
        ("H5", "HTML5", "Semantic Web"),
        ("Cf", "Cloudflare", "Edge & Network"),
        ("Dk", "Docker", "Containers"),
    ]
    skill_tiles = []
    for idx, (code, sname, role) in enumerate(core_skills):
        col, row = idx % 4, idx // 4
        sx, sy = 42 + col * 222, 172 + row * 102
        cx, cy = sx + 33, sy + 41
        delay = row * 0.32 + col * 0.2
        skill_tiles.append(
            f'<g class="sk-monolith" style="animation-delay:{delay:.2f}s">'
            + render_3d_neon_slab(sx, sy, 204, 82, "skNeonSubtle", depth=6, rx=13)
            + f'<polygon points="{cx},{cy - 20} {cx + 17.5},{cy - 10} {cx + 17.5},{cy + 10} {cx},{cy + 20} {cx - 17.5},{cy + 10} {cx - 17.5},{cy - 10}" fill="{NEON}" fill-opacity="0.12" stroke="{NEON}" stroke-opacity="0.92" stroke-width="1.35" filter="url(#skNeonSubtle)"/>'
            + f'<text x="{cx}" y="{cy + 5}" text-anchor="middle" font-family="\'LuxurySans\',\'Plus Jakarta Sans\',sans-serif" font-size="13" font-weight="700" fill="{NEON_CORE}">{esc(code)}</text>'
            + f'<text x="{sx + 62}" y="{sy + 38}" font-family="\'LuxuryDisplay\',\'Cinzel\',\'Georgia\',serif" font-size="15.5" font-weight="700" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.35" paint-order="stroke fill" letter-spacing="0.8">{esc(sname.upper())}</text>'
            + f'<text x="{sx + 62}" y="{sy + 59}" font-family="\'LuxurySans\',\'Plus Jakarta Sans\',sans-serif" font-size="13" font-weight="500" fill="{NEON_MUTED}">{esc(role)}</text>'
            + "</g>"
        )

    exploring = [
        (42, "01 · RESEARCH", "MACHINE LEARNING", "Neural architectures &amp; model workflows", "sk-pedestal-1", 17.5),
        (342, "02 · SYSTEMS", "ARTIFICIAL INTELLIGENCE", "Autonomous reasoning &amp; agentic tools", "sk-pedestal-2", 15.2),
        (642, "03 · INTERACTION", "VOICE-BASED AGENT", "Real-time spoken personal OS", "sk-pedestal-3", 17.2),
    ]
    exp_svg = "".join(
        f'<g class="{cls}">'
        + render_3d_neon_slab(ex, 538, 276, 112, "skNeonSubtle", depth=6, rx=15)
        + f'<text x="{ex + 138}" y="566" text-anchor="middle" font-family="\'LuxurySans\',\'Plus Jakarta Sans\',sans-serif" font-size="11.5" font-weight="700" fill="{NEON}" letter-spacing="1.8">{idx_lbl}</text>'
        + render_3d_neon_title(title, ex + 138, 599, fs, 1.1, "skNeonWide", "skNeonSubtle", depth=3, step_x=0.36, step_y=0.78, text_anchor="middle", stroke_width=0.55)
        + f'<text x="{ex + 138}" y="629" text-anchor="middle" font-family="\'LuxurySans\',\'Plus Jakarta Sans\',sans-serif" font-size="13" font-weight="500" fill="{NEON_MUTED}">{sub}</text>'
        + "</g>"
        for ex, idx_lbl, title, sub, cls, fs in exploring
    )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="960" height="694" viewBox="0 0 960 694" fill="none" role="img" aria-label="Skills and Tech Stack — 3D Neon Animated Matrix">
  <style>
    {font_css}
    .sk-3d-title {{ animation: sk3dFloat 5.2s ease-in-out infinite; }}
    @keyframes sk3dFloat {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-4px); }} }}
    .sk-neon-pulse {{ animation: skNeonPulse 3.5s ease-in-out infinite; }}
    @keyframes skNeonPulse {{ 0%, 100% {{ opacity: 0.48; }} 50% {{ opacity: 0.92; }} }}
    .sk-monolith {{ animation: skWaveFloat 4.6s ease-in-out infinite; }}
    @keyframes skWaveFloat {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-4.5px); }} }}
    .sk-pedestal-1 {{ animation: skPedFloat 5.2s ease-in-out 0s infinite; }}
    .sk-pedestal-2 {{ animation: skPedFloat 5.2s ease-in-out 0.7s infinite; }}
    .sk-pedestal-3 {{ animation: skPedFloat 5.2s ease-in-out 1.4s infinite; }}
    @keyframes skPedFloat {{ 0%, 100% {{ transform: translateY(0px); }} 50% {{ transform: translateY(-4.5px); }} }}
    .sk-orbit-cw {{ animation: skSpinCw 16s linear infinite; }}
    .sk-orbit-ccw {{ animation: skSpinCcw 22s linear infinite; }}
    .sk-gem-float {{ animation: skGemBob 3.8s ease-in-out infinite; }}
    @keyframes skSpinCw {{ from {{ transform: rotate(0deg); }} to {{ transform: rotate(360deg); }} }}
    @keyframes skSpinCcw {{ from {{ transform: rotate(360deg); }} to {{ transform: rotate(0deg); }} }}
    @keyframes skGemBob {{ 0%, 100% {{ transform: translateY(0px) scale(1); }} 50% {{ transform: translateY(-3px) scale(1.06); }} }}
    @media (prefers-reduced-motion: reduce) {{
      .sk-3d-title, .sk-neon-pulse, .sk-monolith, .sk-pedestal-1, .sk-pedestal-2, .sk-pedestal-3,
      .sk-orbit-cw, .sk-orbit-ccw, .sk-gem-float {{ animation: none !important; }}
    }}
  </style>
  <defs>
    <clipPath id="skClip"><rect x="0" y="0" width="960" height="694" rx="24"/></clipPath>
    <radialGradient id="skWallGlow" cx="320" cy="100" r="440" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="{NEON}" stop-opacity="0.13"/><stop offset="100%" stop-color="{NEON}" stop-opacity="0"/>
    </radialGradient>
{build_neon_filters("sk")}
  </defs>
  <g clip-path="url(#skClip)">
    <rect x="0" y="0" width="960" height="694" fill="{NEON_BG}"/>
    <rect x="0" y="0" width="960" height="694" fill="url(#skWallGlow)"/>
    {render_perspective_grid(960, 694)}
    <g>
      {render_neon_script("Craft &amp; Mastery", 44, 56, 29, "skNeonTight")}
      <line x1="244" y1="48" x2="372" y2="48" stroke="{NEON}" stroke-opacity="0.72" stroke-width="1.2" filter="url(#skNeonSubtle)"/>
      <polygon points="378,44.5 382,48 378,51.5 374,48" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.8" filter="url(#skNeonSubtle)"/>
    </g>
    {main_3d}
    <text x="44" y="145" font-family="'LuxurySans','Plus Jakarta Sans',sans-serif" font-size="14.5" font-weight="500" fill="{NEON_MUTED}" letter-spacing="0.4">Core Languages · AI &amp; ML Frameworks · Cloud &amp; Developer Tooling</text>
    {render_3d_neon_crest(866, 84, 32, "12 CORE", "sk", "skNeonSubtle")}
    {"".join(skill_tiles)}
    <g>
      <line x1="42" y1="507" x2="352" y2="507" stroke="{NEON}" stroke-opacity="0.58" stroke-width="1.2" filter="url(#skNeonSubtle)"/>
      <polygon points="362,503.5 366,507 362,510.5 358,507" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.8" filter="url(#skNeonSubtle)"/>
      {render_neon_script("Currently Exploring", 480, 515, 27, "skNeonTight", text_anchor="middle")}
      <polygon points="598,503.5 602,507 598,510.5 594,507" fill="{NEON_CORE}" stroke="{NEON}" stroke-width="0.8" filter="url(#skNeonSubtle)"/>
      <line x1="608" y1="507" x2="912" y2="507" stroke="{NEON}" stroke-opacity="0.58" stroke-width="1.2" filter="url(#skNeonSubtle)"/>
    </g>
    {exp_svg}
  </g>
{render_luxury_neon_frame(960, 694, "skNeonSubtle")}
</svg>'''


def main():
    token = os.environ.get("PROFILE_TOKEN") or os.environ.get("GITHUB_TOKEN")
    out = Path("assets/custom-profile")
    out.mkdir(parents=True, exist_ok=True)

    if not token:
        # Local offline render using public/avatar.png and src/lib/sailikCalendar.json
        avatar_path = Path("public/avatar.png")
        avatar_bytes = (
            avatar_path.read_bytes()
            if avatar_path.exists()
            else fetch(f"https://github.com/{U}.png")
        )
        mime = "image/png" if avatar_bytes[:4] == b"\x89PNG" else "image/jpeg"
        avatar_uri = f"data:{mime};base64,{base64.b64encode(avatar_bytes).decode()}"
        svg = render_collector_card(
            name="Sailik Nanda",
            handle="@sailiknanda",
            subtitle="JavaScript · Python developer",
            stars=10,
            followers=1,
            contributions=1913,
            day_streak=3,
            repos_count=6,
            since_year=2025,
            edition_year=2026,
            rarity="COMMON",
            languages=[("JavaScript", 41), ("Python", 31), ("CSS", 13)],
            avatar_data_uri=avatar_uri,
        )
        (out / "collector.svg").write_text(svg, encoding="utf-8")

        cal_path = Path("src/lib/sailikCalendar.json")
        if cal_path.exists():
            weeks_matrix = json.loads(cal_path.read_text(encoding="utf-8"))["weeks"]
            (out / "city.svg").write_text(
                render_city_card(weeks_matrix, handle="@sailiknanda"),
                encoding="utf-8",
            )
            (out / "activity.svg").write_text(
                render_activity_card(weeks_matrix),
                encoding="utf-8",
            )
            (out / "behind.svg").write_text(
                render_behind_card(weeks_matrix, days_on_set=3),
                encoding="utf-8",
            )

        gif_path = out / "coding-room.gif"
        if not gif_path.exists() or gif_path.stat().st_size == 0:
            gif_path.write_bytes(
                fetch("https://i.pinimg.com/originals/e1/7a/b9/e17ab9681bec36303a67cd0e13a7b170.gif")
            )
        (out / "coding-room.svg").write_text(
            render_coding_room(name="Sailik Nanda", screen_status_line="ERA_OS // BUILDING..."),
            encoding="utf-8",
        )
        write_midnight_desk_svg(out, handle="@sailiknanda")
        (out / "hero-title.svg").write_text(render_hero_title(name="Sailik Nanda"), encoding="utf-8")
        (out / "about-bio.svg").write_text(render_about_bio(name="Sailik Nanda"), encoding="utf-8")
        (out / "projects-showcase.svg").write_text(render_projects_showcase(), encoding="utf-8")
        (out / "skills-showcase.svg").write_text(render_skills_showcase(), encoding="utf-8")
        return

    q = """query($login:String!){
      user(login:$login){
        name
        login
        createdAt
        avatarUrl
        followers{totalCount}
        repositories(first:100,ownerAffiliations:OWNER,privacy:PUBLIC,isFork:false){
          totalCount
          nodes{
            stargazerCount
            languages(first:10,orderBy:{field:SIZE,direction:DESC}){
              edges{size node{name}}
            }
          }
        }
        contributionsCollection{
          contributionCalendar{
            totalContributions
            weeks{contributionDays{date contributionCount}}
          }
        }
      }
    }"""
    r = json.loads(
        fetch("https://api.github.com/graphql", {"query": q, "variables": {"login": U}}, token)
    )
    u = r["data"]["user"]
    cal = u["contributionsCollection"]["contributionCalendar"]
    weeks = cal["weeks"]
    days = [d for w in weeks for d in w["contributionDays"]]
    total = cal["totalContributions"]
    repos = u["repositories"]["nodes"]
    stars = sum(x["stargazerCount"] for x in repos)
    followers = u["followers"]["totalCount"]
    repos_count = u["repositories"]["totalCount"]
    since_year = int(u["createdAt"][:4])
    edition_year = date.today().year

    lang_totals = {}
    for repo in repos:
        for edge in repo["languages"]["edges"]:
            lname = edge["node"]["name"]
            lang_totals[lname] = lang_totals.get(lname, 0) + edge["size"]
    total_bytes = sum(lang_totals.values()) or 1
    top_langs = [
        (name, max(1, round((size / total_bytes) * 100)))
        for name, size in sorted(lang_totals.items(), key=lambda kv: kv[1], reverse=True)[:3]
    ]
    if not top_langs:
        top_langs = [("JavaScript", 41), ("Python", 31), ("CSS", 13)]

    subtitle_langs = " · ".join(name for name, _ in top_langs[:2])
    subtitle = f"{subtitle_langs} developer"

    run = best = 0
    for d in days:
        run = run + 1 if d["contributionCount"] else 0
        best = max(best, run)
    current = 0
    for d in reversed(days[:-1] if days and days[-1]["contributionCount"] == 0 else days):
        if not d["contributionCount"]:
            break
        current += 1

    avatar_bytes = fetch(u["avatarUrl"])
    mime = "image/png" if avatar_bytes[:4] == b"\x89PNG" else "image/jpeg"
    avatar_uri = f"data:{mime};base64,{base64.b64encode(avatar_bytes).decode()}"

    handle = "@" + u["login"].lower()
    display_name = u["name"] or U
    collector_svg = render_collector_card(
        name=display_name,
        handle=handle,
        subtitle=subtitle,
        stars=stars,
        followers=followers,
        contributions=total,
        day_streak=current,
        repos_count=repos_count,
        since_year=since_year,
        edition_year=edition_year,
        rarity=compute_rarity(stars, total),
        languages=top_langs,
        avatar_data_uri=avatar_uri,
    )
    (out / "collector.svg").write_text(collector_svg, encoding="utf-8")

    # Component 02: Isometric 3D Contribution City from live GraphQL weeks
    weeks_matrix = []
    for w in weeks:
        col = [0] * 7
        for d in w["contributionDays"]:
            idx = (date.fromisoformat(d["date"]).weekday() + 1) % 7
            col[idx] = d["contributionCount"]
        weeks_matrix.append(col)
    (out / "city.svg").write_text(
        render_city_card(weeks_matrix, handle=handle),
        encoding="utf-8",
    )

    # Component 03: Contribution Activity aurora heatmap from live GraphQL weeks
    (out / "activity.svg").write_text(
        render_activity_card(weeks_matrix),
        encoding="utf-8",
    )

    # Component 04: Behind the Scenes · 26 Weeks cinema-gold card from live GraphQL weeks
    (out / "behind.svg").write_text(
        render_behind_card(
            weeks_matrix,
            days_on_set=current,
            longest_shoot=best,
            scenes_this_year=total,
        ),
        encoding="utf-8",
    )

    # Component 05: Keep exact animated coding-room.gif intact (fetch if missing) + SVG backup
    gif_path = out / "coding-room.gif"
    if not gif_path.exists() or gif_path.stat().st_size == 0:
        gif_path.write_bytes(
            fetch("https://i.pinimg.com/originals/e1/7a/b9/e17ab9681bec36303a67cd0e13a7b170.gif")
        )
    (out / "coding-room.svg").write_text(
        render_coding_room(
            name=display_name,
            screen_status_line=f"ERA_OS // {total:,} COMMITS",
        ),
        encoding="utf-8",
    )

    # Component 06: Midnight Desk Closing Cinema Showcase
    write_midnight_desk_svg(out, handle=handle)

    # Styled Animated Luxury 3D Hero Title, Bio, Projects & Skills Showcase cards
    (out / "hero-title.svg").write_text(render_hero_title(name=display_name), encoding="utf-8")
    (out / "about-bio.svg").write_text(render_about_bio(name=display_name), encoding="utf-8")
    (out / "projects-showcase.svg").write_text(render_projects_showcase(), encoding="utf-8")
    (out / "skills-showcase.svg").write_text(render_skills_showcase(), encoding="utf-8")


if __name__ == "__main__":
    main()
