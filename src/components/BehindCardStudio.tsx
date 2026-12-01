import { useMemo, useState } from 'react';
import { Check, Code2, Copy, Download, Eye, Play, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  renderBehindCardSvg,
  type BehindCardConfig,
} from '../lib/renderBehindCard';
import { triggerFileDownload } from '../lib/exportTemplates';

interface BehindCardStudioProps {
  config: BehindCardConfig;
  onChange: (next: BehindCardConfig) => void;
  onReset: () => void;
}

type StudioTab = 'preview' | 'customize' | 'code';
type CanvasBackdrop = 'github-dark' | 'github-light' | 'obsidian';

export function BehindCardStudio({ config, onChange, onReset }: BehindCardStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('preview');
  const [backdrop, setBackdrop] = useState<CanvasBackdrop>('github-dark');
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const isAnimated = config.animated !== false;
  const svgMarkup = useMemo(() => renderBehindCardSvg(config), [config]);

  const handleReplayWave = () => {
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
    triggerFileDownload('behind.svg', svgMarkup);
  };

  const updateField = <K extends keyof BehindCardConfig>(key: K, value: BehindCardConfig[K]) => {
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
            Component 04 · assets/custom-profile/behind.svg
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
            Behind the Scenes · 26 Weeks
          </h1>
          <p className="mt-1 text-sm text-slate-400 max-w-2xl">
            Pure SVG warm cinema-gold card built from Pic #4 showing your last 26 weeks of commits alongside Days on Set, Longest Shoot ({config.longestShoot} days), and Scenes This Year ({config.scenesThisYear.toLocaleString('en-US')}).
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Behind the scenes view mode"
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
              <span className="font-mono text-slate-300">960 × 276</span>
              <span aria-hidden="true">·</span>
              <span>Cinema Gold Vector SVG</span>
              <span aria-hidden="true">·</span>
              <span>26 × 7 Live GitHub Grid</span>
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
                onClick={handleReplayWave}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Replay Wave</span>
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

          <div className="p-6 sm:p-10 flex items-center justify-center">
            <div
              key={replayKey}
              data-testid="behind-svg-stage"
              data-replay-count={replayKey}
              className="w-full max-w-[960px] [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: svgMarkup }}
            />
          </div>
        </div>
      )}

      {activeTab === 'preview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Warm Cinema Noir Gradient</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Soft amber spotlight over deep espresso-black with a subtle antique gold hairline border matching Pic #4.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Exact 26-Week Gold Matrix</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Displays the most recent 26 weeks in bottom-to-top cinema grid order, glowing champagne-gold on peak days.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Live Streak &amp; Scene Telemetry</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Synced into <code className="text-cyan-300 font-mono text-xs">scripts/render_custom_profile.py</code> to recalculate current streak, longest shoot, and yearly total automatically.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'customize' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0e111a] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white font-display">
                Behind the Scenes Parameters
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Adjust cinema labels or streak readouts; the SVG updates instantaneously.
              </p>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset to Sailik&apos;s Stats</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1.5 md:col-span-2 lg:col-span-3">
              <span className="text-xs font-medium text-slate-400">Kicker Title</span>
              <input
                type="text"
                value={config.kickerTitle}
                onChange={(e) => updateField('kickerTitle', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Days on Set (Current Streak)</span>
              <input
                type="number"
                min={0}
                value={config.daysOnSet}
                onChange={(e) => updateField('daysOnSet', Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Longest Shoot (Best Streak)</span>
              <input
                type="number"
                min={0}
                value={config.longestShoot}
                onChange={(e) => updateField('longestShoot', Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Scenes This Year (Total)</span>
              <input
                type="number"
                min={0}
                value={config.scenesThisYear}
                onChange={(e) => updateField('scenesThisYear', Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>
          </div>
        </div>
      )}

      {activeTab === 'code' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-300">
              assets/custom-profile/behind.svg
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
                <span>Download behind.svg</span>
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
