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
                delay_ms = round(110 + wave_progress * 1100 + d * 28)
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
      animation: cityRise 920ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }}
    @keyframes cityRise {{
      0% {{ transform: translateY(var(--rise-y)); }}
      100% {{ transform: translateY(0px); }}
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
    collector_svg = render_collector_card(
        name=u["name"] or U,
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

    # Baseline cards for components #3-#4 (will be upgraded as reference images #3-#5 arrive)
    def txt(x, y, s, size=16, color="#e6faff", extra=""):
        return f'<text x="{x}" y="{y}" font-size="{size}" fill="{color}" {extra}>{esc(s)}</text>'

    def rect(x, y, w, h, c, rx=0, extra=""):
        return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" {extra}/>'

    def save_card(name, h, body, bg="#0b101a"):
        (out / f"{name}.svg").write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" width="900" height="{h}" viewBox="0 0 900 {h}" font-family="Arial,sans-serif">'
            '<defs>'
            '<linearGradient id="blue" x2="1" y2="1"><stop stop-color="#134d60"/><stop offset=".4" stop-color="#101727"/><stop offset="1" stop-color="#241b39"/></linearGradient>'
            '<linearGradient id="gold" x2="1" y2="1"><stop stop-color="#33270e"/><stop offset="1" stop-color="#080807"/></linearGradient>'
            "</defs>"
            + rect(0, 0, 900, h, bg, 24)
            + body
            + "</svg>",
            encoding="utf-8",
        )

    def grid(ws, x, y, step, colors):
        out_str = ""
        for i, w in enumerate(ws):
            for d in w["contributionDays"]:
                n = d["contributionCount"]
                j = (date.fromisoformat(d["date"]).weekday() + 1) % 7
                level = 0 if n == 0 else min(4, 1 + int(math.log2(n)))
                out_str += rect(x + i * step, y + j * step, step - 3, step - 3, colors[level], 2)
        return out_str

    b = (
        rect(0, 0, 900, 240, "url(#blue)", 24)
        + rect(28, 25, 844, 190, "#0c1420", 20, 'stroke="#2383a4"')
        + txt(47, 62, "Contribution Activity", 27, "#24c9fa")
        + txt(49, 90, f"{total:,} contributions in the last year", 15, "#8edfff")
        + grid(weeks, 48, 112, 15, ["#102131", "#17465d", "#186c8c", "#2496bd", "#23c7f4"])
    )
    save_card("activity", 240, b)

    b = (
        rect(0, 0, 900, 265, "url(#gold)", 24)
        + txt(35, 44, "B E H I N D   T H E   S C E N E S  ·  26 WEEKS", 13, "#d3b875")
        + grid(weeks[-26:], 35, 77, 18, ["#211d12", "#45361a", "#79591e", "#b48732", "#ffda73"])
    )
    for i, (label, val) in enumerate(
        [
            ("DAYS ON SET", f"{current} days"),
            ("LONGEST SHOOT", f"{best} days"),
            ("SCENES THIS YEAR", f"{total:,}"),
        ]
    ):
        b += txt(590, 83 + i * 57, label, 12, "#d3b875") + txt(590, 106 + i * 57, val, 22, "#fff1c8")
    save_card("behind", 265, b)


if __name__ == "__main__":
    main()
