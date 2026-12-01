import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Check, Code2, Copy, Download, Eye, ImagePlus, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  renderMidnightDeskSvg,
  type MidnightDeskConfig,
} from '../lib/renderMidnightDesk';
import { imageUrlToDataUri, triggerFileDownload } from '../lib/exportTemplates';

interface MidnightDeskStudioProps {
  config: MidnightDeskConfig;
  onChange: (next: MidnightDeskConfig) => void;
  onReset: () => void;
}

type StudioTab = 'preview' | 'customize' | 'code';
type StageBackdrop = 'github-dark' | 'github-light' | 'obsidian';

export function MidnightDeskStudio({
  config,
  onChange,
  onReset,
}: MidnightDeskStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('preview');
  const [backdrop, setBackdrop] = useState<StageBackdrop>('github-dark');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const svgMarkup = useMemo(() => renderMidnightDeskSvg(config), [config]);

  const stageBgClass =
    backdrop === 'github-light'
      ? 'bg-[#f6f8fa] border-slate-300/80'
      : backdrop === 'obsidian'
        ? 'bg-[#050609] border-slate-800/80'
        : 'bg-[#0d1117] border-slate-800/90';

  const handleCopySvg = async () => {
    await navigator.clipboard.writeText(svgMarkup);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSvg = async () => {
    setDownloading(true);
    try {
      const embeddedImage = await imageUrlToDataUri(config.imageHref);
      const standaloneSvg = renderMidnightDeskSvg({
        ...config,
        imageHref: embeddedImage,
      });
      triggerFileDownload('midnight-desk.svg', standaloneSvg);
    } finally {
      setDownloading(false);
    }
  };

  const handleUploadImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onChange({ ...config, imageHref: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-amber-400">
            Component 06 · assets/custom-profile/midnight-desk.svg
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
            Keep Coding · Midnight Desk Closing Banner
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Cinema-framed widescreen showcase placed right after Behind the Scenes to unite your cool midnight-blue and warm amber profile themes.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Midnight desk banner view mode"
          className="inline-flex items-center rounded-lg bg-[#111420] p-1 border border-slate-800 self-start sm:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'preview'}
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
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
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'customize'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Customize Banner</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'code'}
            onClick={() => setActiveTab('code')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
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

      {/* Live Preview Stage */}
      <div className={`rounded-2xl border p-5 sm:p-8 transition-colors ${stageBgClass}`}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-mono">1200 × 675</span>
            <span aria-hidden="true">·</span>
            <span>Rounded Cinema Frame</span>
            <span aria-hidden="true">·</span>
            <span>Cyan → Amber Dual Rim</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-lg bg-[#111420] p-0.5 border border-slate-800 text-xs">
              {(
                [
                  { id: 'github-dark', label: 'GitHub Dark' },
                  { id: 'github-light', label: 'GitHub Light' },
                  { id: 'obsidian', label: 'Obsidian' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBackdrop(option.id)}
                  className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    backdrop === option.id
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onChange({ ...config, showCaption: !config.showCaption })}
              aria-pressed={config.showCaption}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                config.showCaption
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 hover:bg-amber-500/25'
                  : 'bg-[#111420] text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{config.showCaption ? 'Caption: On' : 'Caption: Off'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={downloading}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#111420] text-slate-200 border border-slate-700 hover:border-slate-500 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{downloading ? 'Embedding...' : 'Download SVG'}</span>
            </button>
          </div>
        </div>

        <div
          data-testid="midnight-desk-stage"
          className="w-full max-w-[920px] mx-auto [&>svg]:w-full [&>svg]:h-auto [&>svg]:block drop-shadow-[0_18px_38px_rgba(0,0,0,0.45)]"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
      </div>

      {/* Customize Banner Panel */}
      {activeTab === 'customize' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0e111a] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white font-display">
                Customize Midnight Desk Showcase
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Edit the closing caption or drop in your own PNG/JPG artwork — exports directly into the rounded cinema SVG.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleUploadImage}
                className="hidden"
                aria-label="Upload custom desk artwork"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-amber-300 border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Swap Artwork PNG/JPG</span>
              </button>
              <button
                type="button"
                onClick={onReset}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 border border-slate-700 hover:border-slate-500 hover:text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Banner</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Eyebrow Label</span>
              <input
                type="text"
                value={config.eyebrow}
                onChange={(e) => onChange({ ...config, eyebrow: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Handle Badge</span>
              <input
                type="text"
                value={config.handleBadge}
                onChange={(e) => onChange({ ...config, handleBadge: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white font-mono focus:outline-none focus:border-amber-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Banner Headline</span>
              <input
                type="text"
                value={config.headline}
                onChange={(e) => onChange({ ...config, headline: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Banner Subtitle</span>
              <input
                type="text"
                value={config.subtitle}
                onChange={(e) => onChange({ ...config, subtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-amber-500"
              />
            </label>
          </div>
        </div>
      )}

      {/* SVG Code Tab */}
      {activeTab === 'code' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-300">
              assets/custom-profile/midnight-desk.svg
            </span>
            <button
              type="button"
              onClick={handleCopySvg}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy SVG</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[380px] leading-relaxed">
            <code>{svgMarkup}</code>
          </pre>
        </div>
      )}

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
          <p className="text-xs font-semibold text-white font-display">Color-Bridge Finale</p>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Placed right after Behind the Scenes so its warm amber desk lamp and cool moonlight tie all 6 sections together.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
          <p className="text-xs font-semibold text-white font-display">Matching Rounded Card</p>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Clipped to exact 24px corners with a subtle cyan-to-gold rim so it blends cleanly on GitHub Dark &amp; Light themes.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
          <p className="text-xs font-semibold text-white font-display">Zero External Dependencies</p>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Artwork is embedded directly inside <code className="font-mono text-amber-300">midnight-desk.svg</code> and refreshed by your Python workflow.
          </p>
        </div>
      </div>
    </section>
  );
}
