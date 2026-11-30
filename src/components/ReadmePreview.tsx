import { useMemo, useState, type MouseEvent } from 'react';
import { Play } from 'lucide-react';
import { renderCollectorCardSvg, type CollectorCardConfig } from '../lib/renderCollectorCard';
import { renderCityCardSvg, type CityCardConfig } from '../lib/renderCityCard';
import { renderActivityCardSvg, type ActivityCardConfig } from '../lib/renderActivityCard';
import { COMPONENT_SLOTS, type NavSectionId } from '../lib/exportTemplates';

interface ReadmePreviewProps {
  config: CollectorCardConfig;
  cityConfig: CityCardConfig;
  activityConfig: ActivityCardConfig;
  onSelectSection: (id: NavSectionId) => void;
}

export function ReadmePreview({
  config,
  cityConfig,
  activityConfig,
  onSelectSection,
}: ReadmePreviewProps) {
  const [githubTheme, setGithubTheme] = useState<'dark' | 'light'>('dark');
  const [cityReplayKey, setCityReplayKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0, active: false });
  const collectorSvg = useMemo(() => renderCollectorCardSvg(config), [config]);
  const citySvg = useMemo(() => renderCityCardSvg(cityConfig), [cityConfig]);
  const activitySvg = useMemo(() => renderActivityCardSvg(activityConfig), [activityConfig]);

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
            Live assembly of all 5 profile components in GitHub&apos;s exact README column width (896px).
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
          <span>3 of 5 final components installed</span>
        </div>

        <div className="p-6 sm:p-10 max-w-[920px] mx-auto space-y-8">
          {/* Slot 5: Intro Header + Artwork */}
          <div
            className={`rounded-xl border border-dashed p-5 text-center space-y-2 ${
              isDark ? 'border-[#30363d] bg-[#161b22]/40' : 'border-[#d0d7de] bg-[#f6f8fa]'
            }`}
          >
            <p className="text-lg font-bold font-display">
              Hey I&apos;m {config.name}
            </p>
            <p className={`text-xs ${isDark ? 'text-[#8b949e]' : 'text-[#656d76]'}`}>
              Component 05 · Upload Pic #5 to build the exact intro header &amp; hero illustration beneath it.
            </p>
            <button
              type="button"
              onClick={() => onSelectSection('card-5')}
              className="mt-1 text-xs font-medium text-cyan-400 hover:underline"
            >
              Inspect slot #5 details
            </button>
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
          <div className="space-y-4">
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

          {/* Upcoming Slot 4 */}
          {COMPONENT_SLOTS.filter((s) => s.index === 4).map((slot) => (
            <div
              key={slot.id}
              className={`rounded-xl border border-dashed p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isDark ? 'border-[#30363d] bg-[#161b22]/40' : 'border-[#d0d7de] bg-[#f6f8fa]'
              }`}
            >
              <div>
                <p className="text-sm font-semibold font-display">
                  0{slot.index}. {slot.title}
                </p>
                <p className={`mt-1 text-xs ${isDark ? 'text-[#8b949e]' : 'text-[#656d76]'}`}>
                  {slot.requestedPart}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectSection(slot.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                  isDark
                    ? 'border-[#30363d] text-[#e6edf3] hover:bg-[#21262d]'
                    : 'border-[#d0d7de] text-[#1f2328] hover:bg-[#eaeef2]'
                }`}
              >
                Awaiting Pic #{slot.index}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
