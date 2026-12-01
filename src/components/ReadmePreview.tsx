import { useMemo, useState, type MouseEvent } from 'react';
import { Play } from 'lucide-react';
import { renderCollectorCardSvg, type CollectorCardConfig } from '../lib/renderCollectorCard';
import { renderCityCardSvg, type CityCardConfig } from '../lib/renderCityCard';
import { renderActivityCardSvg, type ActivityCardConfig } from '../lib/renderActivityCard';
import { renderBehindCardSvg, type BehindCardConfig } from '../lib/renderBehindCard';
import { type CodingRoomConfig } from '../lib/renderCodingRoom';
import {
  renderMidnightDeskSvg,
  type MidnightDeskConfig,
} from '../lib/renderMidnightDesk';
import {
  DEFAULT_BIO_SHOWCASE_CONFIG,
  renderAboutBioSvg,
  renderHeroTitleSvg,
  renderProjectsShowcaseSvg,
} from '../lib/renderBioShowcase';

interface ReadmePreviewProps {
  config: CollectorCardConfig;
  cityConfig: CityCardConfig;
  activityConfig: ActivityCardConfig;
  behindConfig: BehindCardConfig;
  codingRoomConfig: CodingRoomConfig;
  midnightDeskConfig: MidnightDeskConfig;
}

export function ReadmePreview({
  config,
  cityConfig,
  activityConfig,
  behindConfig,
  codingRoomConfig,
  midnightDeskConfig,
}: ReadmePreviewProps) {
  const [githubTheme, setGithubTheme] = useState<'dark' | 'light'>('dark');
  const [cityReplayKey, setCityReplayKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0, active: false });
  const collectorSvg = useMemo(() => renderCollectorCardSvg(config), [config]);
  const citySvg = useMemo(() => renderCityCardSvg(cityConfig), [cityConfig]);
  const activitySvg = useMemo(() => renderActivityCardSvg(activityConfig), [activityConfig]);
  const behindSvg = useMemo(() => renderBehindCardSvg(behindConfig), [behindConfig]);
  const midnightDeskSvg = useMemo(() => renderMidnightDeskSvg(midnightDeskConfig), [midnightDeskConfig]);
  const aboutBioSvg = useMemo(() => renderAboutBioSvg(DEFAULT_BIO_SHOWCASE_CONFIG), []);
  const heroTitleSvg = useMemo(() => renderHeroTitleSvg(codingRoomConfig.name, true), [codingRoomConfig.name]);
  const projectsShowcaseSvg = useMemo(() => renderProjectsShowcaseSvg(true), []);

  const isDark = githubTheme === 'dark';
  const collectorAnimated = config.animated !== false;

  const handleCollectorMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!collectorAnimated) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - py) * 14).toFixed(2)),
      ry: Number(((px - 0.5) * 18).toFixed(2)),
      tx: Number(((px - 0.5) * 14).toFixed(1)),
      ty: Number(((py - 0.5) * 10 - 8).toFixed(1)),
      active: true,
    });
  };

  const handleCollectorLeave = () => {
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0, active: false });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-cyan-400">
            SailikNanda / SailikNanda · README.md
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
            Full GitHub Profile README Preview
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Live assembly of all 6 profile components in GitHub&apos;s exact README column width (896px).
          </p>
        </div>

        <div className="inline-flex items-center rounded-lg bg-[#111420] p-1 border border-slate-800 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setGithubTheme('dark')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isDark ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            GitHub Dark
          </button>
          <button
            type="button"
            onClick={() => setGithubTheme('light')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              !isDark ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            GitHub Light
          </button>
        </div>
      </div>

      {/* GitHub README Container */}
      <div
        className={`rounded-xl border transition-colors ${
          isDark
            ? 'bg-[#0d1117] border-[#30363d] text-[#e6edf3]'
            : 'bg-[#ffffff] border-[#d0d7de] text-[#1f2328]'
        }`}
      >
        <div
          className={`px-4 py-2.5 border-b text-xs font-mono flex items-center justify-between ${
            isDark
              ? 'border-[#30363d] text-[#8b949e] bg-[#161b22]'
              : 'border-[#d0d7de] text-[#656d76] bg-[#f6f8fa]'
          }`}
        >
          <span>SailikNanda / README.md</span>
          <span>Full Profile · 6 Visual Cards + Animated Bio &amp; Projects</span>
        </div>

        <div className="p-6 sm:p-10 max-w-[920px] mx-auto space-y-8">
          {/* Slot 5: Animated Flowing-Gradient Hero Title + Exact Coding Room GIF */}
          <div data-testid="readme-preview-card5" className="space-y-4">
            <div
              data-testid="readme-preview-hero-title"
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: heroTitleSvg }}
            />
            <div className="w-full rounded-xl overflow-hidden border border-slate-800/70">
              <img
                src="/assets/custom-profile/coding-room.gif"
                alt="Animated pixel-art late-night coding room"
                className="w-full h-auto block [image-rendering:pixelated]"
              />
            </div>
            <div className="h-[3px] w-full rounded-full bg-gradient-to-r from-[#FF512F] via-[#F09819] via-[#36D1DC] via-[#5B86E5] to-[#C084FC]" />
          </div>

          {/* Slot 1: Live Pure-Code Collector's Edition Card */}
          <div className="space-y-2">
            <div
              onMouseMove={handleCollectorMove}
              onMouseLeave={handleCollectorLeave}
              style={
                collectorAnimated
                  ? {
                      transform: `perspective(950px) translate3d(${tilt.tx}px, ${tilt.ty}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.024 : 1})`,
                      transition: tilt.active
                        ? 'transform 90ms ease-out, box-shadow 180ms ease-out'
                        : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 360ms ease',
                      boxShadow: tilt.active
                        ? '0 26px 52px -12px rgba(0, 0, 0, 0.65)'
                        : '0 8px 24px -8px rgba(0, 0, 0, 0.28)',
                    }
                  : undefined
              }
              className="relative w-full rounded-[26px] will-change-transform"
            >
              <div
                className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                dangerouslySetInnerHTML={{ __html: collectorSvg }}
              />
            </div>
          </div>

          {/* Slot 2: Live Pure-Code Contribution City */}
          <div data-testid="readme-preview-city-section" className="space-y-4">
            <div
              className={`pb-2 border-b flex items-center justify-between gap-3 ${
                isDark ? 'border-[#21262d]' : 'border-[#d8dee4]'
              }`}
            >
              <h2
                className={`text-2xl font-bold font-display ${
                  isDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'
                }`}
              >
                The city I built this year
              </h2>
              <button
                type="button"
                onClick={() => setCityReplayKey((k) => k + 1)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'border-[#30363d] text-cyan-300 hover:bg-[#21262d]'
                    : 'border-[#d0d7de] text-cyan-700 hover:bg-[#f6f8fa]'
                }`}
              >
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>Replay Rise</span>
              </button>
            </div>
            <div
              key={cityReplayKey}
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: citySvg }}
            />
          </div>

          {/* Slot 3: Live Pure-Code Contribution Activity */}
          <div className="space-y-2">
            <div
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: activitySvg }}
            />
          </div>

          {/* Slot 4: Live Pure-Code Behind the Scenes */}
          <div className="space-y-2">
            <div
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: behindSvg }}
            />
          </div>

          <div className="h-[3px] w-full rounded-full bg-gradient-to-r from-[#FF512F] via-[#F09819] via-[#36D1DC] via-[#5B86E5] to-[#C084FC]" />

          {/* Animated Colored-Font Bio & About Me */}
          <div data-testid="readme-preview-bio" className="space-y-4">
            <div
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: aboutBioSvg }}
            />
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded bg-[#0A101F] border border-[#36D1DC]/40 text-[#36D1DC] font-semibold">
                FOCUS: AI AGENTS
              </span>
              <span className="px-3 py-1 rounded bg-[#0A101F] border border-[#5B86E5]/40 text-[#7aa2f7] font-semibold">
                BUILDING: ERA
              </span>
              <span className="px-3 py-1 rounded bg-[#0A101F] border border-[#F09819]/40 text-[#F09819] font-semibold">
                FIELD: IT · MAKAUT
              </span>
              <span className="px-3 py-1 rounded bg-[#0A101F] border border-[#34D399]/40 text-[#34D399] font-semibold">
                WEST BENGAL, INDIA
              </span>
            </div>
          </div>

          {/* Animated Colored-Font Featured ERA & Public Projects */}
          <div data-testid="readme-preview-projects" className="space-y-4">
            <div
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: projectsShowcaseSvg }}
            />
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
              {[
                { label: 'ERA AI Agent', href: 'https://era-ai-os.vercel.app', color: 'text-[#36D1DC] border-[#36D1DC]/40' },
                { label: 'Finera (Android)', href: 'https://github.com/SailikNanda/finance-tracker', color: 'text-[#34D399] border-[#34D399]/40' },
                { label: 'Aurora VidGrab', href: 'https://github.com/SailikNanda/Aurora-Vidgrab', color: 'text-[#F09819] border-[#F09819]/40' },
                { label: 'ERA System Prompts', href: 'https://github.com/SailikNanda/ERA-System-Prompts', color: 'text-[#a5b4fc] border-[#818CF8]/40' },
              ].map((repo) => (
                <a
                  key={repo.label}
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-3 py-1 rounded bg-[#0A101F] border ${repo.color} font-semibold hover:brightness-125 transition-all`}
                >
                  {repo.label}
                </a>
              ))}
            </div>
          </div>

          {/* Tech Stack & Exploring */}
          <div className="space-y-3 text-center">
            <h3
              className={`text-lg font-bold font-display ${
                isDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'
              }`}
            >
              Tech Stack &amp; What I&apos;m Exploring
            </h3>
            <p className={`text-xs font-mono ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Python · PyTorch · Git · GitHub · Linux · VS Code · HTML · JavaScript · React · Node.js · Cloudflare · Docker
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded bg-[#0A101F] border border-[#36D1DC]/40 text-[#36D1DC]">
                Machine Learning
              </span>
              <span className="px-3 py-1 rounded bg-[#0A101F] border border-[#5B86E5]/40 text-[#7aa2f7]">
                Artificial Intelligence
              </span>
              <span className="px-3 py-1 rounded bg-[#0A101F] border border-[#F09819]/40 text-[#F09819]">
                Voice-based Agent
              </span>
            </div>
          </div>

          {/* Slot 6: Midnight Desk Closing Cinema Showcase + Connect With Me */}
          <div data-testid="readme-preview-card6" className="space-y-5 pt-2">
            <div
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: midnightDeskSvg }}
            />
            <div className="h-[3px] w-full rounded-full bg-gradient-to-r from-[#FF512F] via-[#F09819] via-[#36D1DC] via-[#5B86E5] to-[#C084FC]" />
            <div className="space-y-3 text-center">
              <h3
                className={`text-base font-bold font-display ${
                  isDark ? 'text-[#e6edf3]' : 'text-[#1f2328]'
                }`}
              >
                Connect With Me
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
                <a href="https://instagram.com/sailiknanda" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded bg-[#0A101F] border border-[#F09819]/40 text-[#F09819] font-semibold hover:brightness-125">Instagram</a>
                <a href="https://www.linkedin.com/in/sailiknanda" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded bg-[#0A66C2] text-white font-semibold hover:brightness-110">LinkedIn</a>
                <a href="mailto:sailiknanda53@gmail.com" className="px-3 py-1.5 rounded bg-[#0A101F] border border-[#36D1DC]/40 text-[#36D1DC] font-semibold hover:brightness-125">Gmail</a>
                <a href="https://github.com/SailikNanda" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded bg-[#0A101F] border border-[#5B86E5]/40 text-[#7aa2f7] font-semibold hover:brightness-125">GitHub</a>
                <a href="https://era-ai-os.vercel.app" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded bg-[#0A101F] border border-[#F09819]/40 text-[#F09819] font-semibold hover:brightness-125">Website</a>
              </div>
              <p className={`text-xs ${isDark ? 'text-[#8b949e]' : 'text-[#656d76]'}`}>
                Thanks for stopping by — please feel free to explore the repositories.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
