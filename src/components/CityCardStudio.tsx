import { useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, Eye, Play, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  DEFAULT_CITY_CONFIG,
  computeCityStats,
  renderCityCardSvg,
  type CityCardConfig,
} from '../lib/renderCityCard';
import { triggerFileDownload } from '../lib/exportTemplates';

interface CityCardStudioProps {
  config: CityCardConfig;
  onChange: (next: CityCardConfig) => void;
  onReset: () => void;
}

type StudioTab = 'preview' | 'customize' | 'code';
type CanvasBackdrop = 'github-dark' | 'github-light' | 'obsidian';

export function CityCardStudio({ config, onChange, onReset }: CityCardStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('preview');
  const [backdrop, setBackdrop] = useState<CanvasBackdrop>('github-dark');
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const isAnimated = config.animated !== false;
  const svgMarkup = useMemo(() => renderCityCardSvg(config), [config]);
  const stats = useMemo(() => computeCityStats(config.weeks), [config.weeks]);

  const handleReplayRise = () => {
    if (!isAnimated) {
      updateField('animated', true);
    }
    setReplayKey((k) => k + 1);
  };

  const handleCopySvg = async () => {
    await navigator.clipboard.writeText(svgMarkup);
    setCopiedSvg(true);
    window.setTimeout(() => setCopiedSvg(false), 2000);
  };

  const handleDownloadSvg = () => {
    triggerFileDownload('city.svg', svgMarkup);
  };

  const updateField = <K extends keyof CityCardConfig>(key: K, value: CityCardConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  const backdropClasses: Record<CanvasBackdrop, string> = {
    'github-dark': 'bg-[#0d1117] border-slate-800',
    'github-light': 'bg-[#ffffff] border-slate-300',
    obsidian: 'bg-[#040508] border-slate-800/80',
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-cyan-400">
            Component 02 · assets/custom-profile/city.svg
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
            The City I Built This Year
          </h1>
          <p className="mt-1 text-sm text-slate-400 max-w-2xl">
            Pure isometric 3D SVG skyline generated directly from your 53-week GitHub contribution calendar ({stats.total.toLocaleString('en-US')} contributions · {stats.activeDays} active days · busiest day {stats.busiestDay}).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="City card view mode"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#111420] border border-slate-800 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'preview'}
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'preview'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Live Preview</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'customize'}
            onClick={() => setActiveTab('customize')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'customize'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Customize Data</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'code'}
            onClick={() => setActiveTab('code')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'code'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>SVG Code</span>
          </button>
        </div>
      </div>

      {activeTab !== 'code' && (
        <div className={`rounded-xl border transition-colors ${backdropClasses[backdrop]} overflow-hidden`}>
          <div className="px-4 py-3 border-b border-slate-800/70 bg-[#111420] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-mono text-slate-300">960 × 464</span>
              <span aria-hidden="true">·</span>
              <span>Isometric 3D Vector SVG</span>
              <span aria-hidden="true">·</span>
              <span>53 × 7 Live GitHub Grid</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center rounded-md bg-[#090b10] p-0.5 border border-slate-800 text-xs">
                {(
                  [
                    { id: 'github-dark', label: 'GitHub Dark' },
                    { id: 'github-light', label: 'GitHub Light' },
                    { id: 'obsidian', label: 'Obsidian' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBackdrop(item.id)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      backdrop === item.id
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleReplayRise}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Replay Rise</span>
              </button>

              <button
                type="button"
                aria-pressed={isAnimated}
                onClick={() => updateField('animated', !isAnimated)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  isAnimated
                    ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAnimated ? 'Animation: On' : 'Animation: Off'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopySvg}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                {copiedSvg ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied SVG</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy SVG</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-10 flex flex-col items-center">
            <div className="w-full max-w-[960px] space-y-5">
              <div
                className={`pb-3 border-b ${
                  backdrop === 'github-light' ? 'border-slate-300' : 'border-slate-700/70'
                }`}
              >
                <h2
                  className={`text-2xl sm:text-3xl font-bold tracking-tight font-display ${
                    backdrop === 'github-light' ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  The city I built this year
                </h2>
              </div>
              <div
                key={replayKey}
                data-testid="city-svg-stage"
                data-replay-count={replayKey}
                className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                dangerouslySetInnerHTML={{ __html: svgMarkup }}
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'preview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Real Contribution Geometry</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Every single building maps 1:1 to a day in Sailik&apos;s real 53-week GitHub contribution calendar, rendered back-to-front.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Dynamic Skyscraper Shading</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Top-right directional lighting smoothly shifts low commits from deep teal up to luminous pale mint on busiest days.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Auto-Updates Every 12 Hours</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Synced directly inside <code className="text-cyan-300 font-mono text-xs">scripts/render_custom_profile.py</code> to grow automatically with every push.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'customize' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0e111a] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white font-display">
                Contribution City Parameters
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Adjust labels or tower scale; the isometric SVG updates instantaneously.
              </p>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset to Sailik&apos;s City</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Kicker Title</span>
              <input
                type="text"
                value={config.title}
                onChange={(e) => updateField('title', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Subtitle</span>
              <input
                type="text"
                value={config.subtitle}
                onChange={(e) => updateField('subtitle', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Handle</span>
              <input
                type="text"
                value={config.handle}
                onChange={(e) => updateField('handle', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Bottom-Left Note</span>
              <input
                type="text"
                value={config.attribution}
                onChange={(e) => updateField('attribution', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Bottom-Right Label</span>
              <input
                type="text"
                value={config.footerLabel}
                onChange={(e) => updateField('footerLabel', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">
                Max Tower Height ({config.maxTowerHeight}px)
              </span>
              <input
                type="range"
                min={90}
                max={190}
                value={config.maxTowerHeight}
                onChange={(e) =>
                  updateField(
                    'maxTowerHeight',
                    Number(e.target.value) || DEFAULT_CITY_CONFIG.maxTowerHeight
                  )
                }
                className="w-full mt-2 accent-cyan-400"
              />
            </label>
          </div>
        </div>
      )}

      {activeTab === 'code' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-300">
              assets/custom-profile/city.svg
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopySvg}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                {copiedSvg ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy SVG Code</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download city.svg</span>
              </button>
            </div>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[540px] leading-relaxed">
            <code>{svgMarkup}</code>
          </pre>
        </div>
      )}
    </section>
  );
}
