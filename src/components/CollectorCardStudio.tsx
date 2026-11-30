import { useMemo, useState, type MouseEvent } from 'react';
import { Check, Code2, Copy, Download, RotateCcw, SlidersHorizontal, Sparkles, Eye } from 'lucide-react';
import {
  DEFAULT_SAILIK_CONFIG,
  renderCollectorCardSvg,
  type CollectorCardConfig,
} from '../lib/renderCollectorCard';
import { imageUrlToDataUri, triggerFileDownload } from '../lib/exportTemplates';

interface CollectorCardStudioProps {
  config: CollectorCardConfig;
  onChange: (next: CollectorCardConfig) => void;
  onReset: () => void;
}

type StudioTab = 'preview' | 'customize' | 'code';
type CanvasBackdrop = 'github-dark' | 'github-light' | 'obsidian';

export function CollectorCardStudio({ config, onChange, onReset }: CollectorCardStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('preview');
  const [backdrop, setBackdrop] = useState<CanvasBackdrop>('github-dark');
  const [copiedSvg, setCopiedSvg] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0, active: false });

  const isAnimated = config.animated !== false;
  const svgMarkup = useMemo(() => renderCollectorCardSvg(config), [config]);

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isAnimated) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 18;
    const rx = (0.5 - py) * 14;
    const tx = (px - 0.5) * 14;
    const ty = (py - 0.5) * 10 - 8;
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      tx: Number(tx.toFixed(1)),
      ty: Number(ty.toFixed(1)),
      active: true,
    });
  };

  const handleStageMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0, active: false });
  };

  const handleCopySvg = async () => {
    setIsExporting(true);
    try {
      const embeddedAvatar = await imageUrlToDataUri(config.avatarHref);
      const standaloneSvg = renderCollectorCardSvg({
        ...config,
        avatarHref: embeddedAvatar,
      });
      await navigator.clipboard.writeText(standaloneSvg);
      setCopiedSvg(true);
      window.setTimeout(() => setCopiedSvg(false), 2000);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownloadSvg = async () => {
    setIsExporting(true);
    try {
      const embeddedAvatar = await imageUrlToDataUri(config.avatarHref);
      const standaloneSvg = renderCollectorCardSvg({
        ...config,
        avatarHref: embeddedAvatar,
      });
      triggerFileDownload('collector.svg', standaloneSvg);
    } finally {
      setIsExporting(false);
    }
  };

  const updateField = <K extends keyof CollectorCardConfig>(
    key: K,
    value: CollectorCardConfig[K]
  ) => {
    onChange({ ...config, [key]: value });
  };

  const updateLanguage = (index: number, field: 'name' | 'power', rawValue: string) => {
    const nextLangs = config.languages.map((lang, idx) => {
      if (idx !== index) return lang;
      if (field === 'power') {
        const parsed = Number.parseInt(rawValue, 10);
        return { ...lang, power: Number.isNaN(parsed) ? 0 : Math.max(0, parsed) };
      }
      return { ...lang, name: rawValue };
    });
    onChange({ ...config, languages: nextLangs });
  };

  const backdropClasses: Record<CanvasBackdrop, string> = {
    'github-dark': 'bg-[#0d1117] border-slate-800',
    'github-light': 'bg-[#ffffff] border-slate-300',
    obsidian: 'bg-[#040508] border-slate-800/80',
  };

  return (
    <section className="space-y-6">
      {/* Section Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-cyan-400">
            Component 01 · assets/custom-profile/collector.svg
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
            Collector&apos;s Edition Profile Card
          </h1>
          <p className="mt-1 text-sm text-slate-400 max-w-2xl">
            Pure SVG code built from Pic #1 with Sailik&apos;s portrait, holographic border, language power rows, and live 2×2 GitHub stats.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Component view mode"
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

      {/* Live SVG Render Canvas (Always visible on Preview & Customize so edits reflect instantly) */}
      {activeTab !== 'code' && (
        <div className={`rounded-xl border transition-colors ${backdropClasses[backdrop]} overflow-hidden`}>
          <div className="px-4 py-3 border-b border-slate-800/70 bg-[#111420] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-mono text-slate-300">960 × 456</span>
              <span aria-hidden="true">·</span>
              <span>Vector SVG</span>
              <span aria-hidden="true">·</span>
              <span>Auto-refreshes via GitHub Actions</span>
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
                aria-pressed={isAnimated}
                onClick={() => updateField('animated', !isAnimated)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  isAnimated
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAnimated ? 'Animation: On' : 'Animation: Off'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopySvg}
                disabled={isExporting}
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
              data-testid="collector-svg-stage"
              data-hover-active={tilt.active ? 'true' : 'false'}
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              style={
                isAnimated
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
              className="relative w-full max-w-[960px] rounded-[26px] will-change-transform"
            >
              <div
                className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                dangerouslySetInnerHTML={{ __html: svgMarkup }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Quick Verification Specs Strip in Preview Mode */}
      {activeTab === 'preview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Holographic Card Frame</p>
            <p className="mt-1.5 text-sm text-slate-200">
              1.1° clockwise collector tilt with 4-corner violet, cyan, mint, and rose-pink SVG foil gradients.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Live GitHub GraphQL Sync</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Synced into <code className="text-cyan-300 font-mono text-xs">scripts/render_custom_profile.py</code> to pull real stars, followers, streak, and language shares.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">GitHub-Safe Base64 Portrait</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Portrait photo is embedded inline inside <code className="text-cyan-300 font-mono text-xs">collector.svg</code> so GitHub renders it reliably.
            </p>
          </div>
        </div>
      )}

      {/* Customize Data Editor */}
      {activeTab === 'customize' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0e111a] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white font-display">
                Live Card Parameters
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Changes regenerate the pure SVG above immediately.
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
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Display Name</span>
              <input
                type="text"
                value={config.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">GitHub Handle</span>
              <input
                type="text"
                value={config.handle}
                onChange={(e) => updateField('handle', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Developer Subtitle</span>
              <input
                type="text"
                value={config.subtitle}
                onChange={(e) => updateField('subtitle', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Stars</span>
              <input
                type="number"
                min={0}
                value={config.stars}
                onChange={(e) => updateField('stars', Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Followers</span>
              <input
                type="number"
                min={0}
                value={config.followers}
                onChange={(e) => updateField('followers', Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Contributions</span>
              <input
                type="number"
                min={0}
                value={config.contributions}
                onChange={(e) =>
                  updateField('contributions', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Day Streak</span>
              <input
                type="number"
                min={0}
                value={config.dayStreak}
                onChange={(e) => updateField('dayStreak', Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Public Repos</span>
              <input
                type="number"
                min={0}
                value={config.reposCount}
                onChange={(e) =>
                  updateField('reposCount', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Rarity Tier</span>
              <select
                value={config.rarity}
                onChange={(e) =>
                  updateField('rarity', e.target.value as CollectorCardConfig['rarity'])
                }
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              >
                <option value="COMMON">COMMON</option>
                <option value="RARE">RARE</option>
                <option value="EPIC">EPIC</option>
                <option value="LEGENDARY">LEGENDARY</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Since Year</span>
              <input
                type="number"
                min={2008}
                max={2030}
                value={config.sinceYear}
                onChange={(e) =>
                  updateField('sinceYear', Number(e.target.value) || DEFAULT_SAILIK_CONFIG.sinceYear)
                }
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Edition Year</span>
              <input
                type="number"
                min={2020}
                max={2035}
                value={config.editionYear}
                onChange={(e) =>
                  updateField(
                    'editionYear',
                    Number(e.target.value) || DEFAULT_SAILIK_CONFIG.editionYear
                  )
                }
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Corner Footer Label</span>
              <input
                type="text"
                placeholder="Optional (leave blank to hide)"
                value={config.footerLabel}
                onChange={(e) => updateField('footerLabel', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>
          </div>

          <div className="pt-4 border-t border-slate-800/80 space-y-3">
            <p className="text-xs font-medium text-slate-400">Top 3 Language Power Rows</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {config.languages.slice(0, 3).map((lang, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg bg-[#090b10] border border-slate-800 grid grid-cols-3 gap-2"
                >
                  <label className="col-span-2 space-y-1">
                    <span className="text-xs text-slate-500">Language #{idx + 1}</span>
                    <input
                      type="text"
                      value={lang.name}
                      onChange={(e) => updateLanguage(idx, 'name', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded bg-[#111420] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
                    />
                  </label>
                  <label className="col-span-1 space-y-1">
                    <span className="text-xs text-slate-500">PWR</span>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={lang.power}
                      onChange={(e) => updateLanguage(idx, 'power', e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded bg-[#111420] border border-slate-800 text-sm text-white font-mono tabular-nums focus:outline-none focus:border-cyan-500"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pure SVG Code Viewer */}
      {activeTab === 'code' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-300">
              assets/custom-profile/collector.svg
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopySvg}
                disabled={isExporting}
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
                    <span>Copy Standalone SVG</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadSvg}
                disabled={isExporting}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download .svg</span>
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
