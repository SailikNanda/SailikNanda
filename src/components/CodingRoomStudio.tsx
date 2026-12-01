import { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  Film,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  renderCodingRoomSvg,
  renderDevIconSvg,
  type CodingRoomConfig,
} from '../lib/renderCodingRoom';

interface CodingRoomStudioProps {
  config: CodingRoomConfig;
  onChange: (next: CodingRoomConfig) => void;
  onReset: () => void;
}

type StudioTab = 'preview' | 'customize' | 'markdown';
type CanvasBackdrop = 'github-dark' | 'github-light' | 'obsidian';

const README_COMPONENT_SNIPPET = `<h1 align="center">Hey 👨‍💻 I'm Sailik Nanda</h1>

<p align="center">
  <img src="./assets/custom-profile/coding-room.gif" width="100%" alt="Animated pixel-art late-night coding room" />
</p>`;

export function CodingRoomStudio({ config, onChange, onReset }: CodingRoomStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('preview');
  const [backdrop, setBackdrop] = useState<CanvasBackdrop>('github-dark');
  const [copiedCode, setCopiedCode] = useState(false);
  const [showSvgFallback, setShowSvgFallback] = useState(false);

  const svgFallbackMarkup = useMemo(() => renderCodingRoomSvg(config), [config]);
  const devBadgeMarkup = useMemo(() => renderDevIconSvg(34), []);

  const updateField = <K extends keyof CodingRoomConfig>(key: K, value: CodingRoomConfig[K]) => {
    onChange({ ...config, [key]: value });
  };

  const dynamicMarkdown = `<h1 align="center">${config.greetingPrefix} 👨‍💻 I'm ${config.name}</h1>

<p align="center">
  <img src="./assets/custom-profile/coding-room.gif" width="100%" alt="Animated pixel-art late-night coding room" />
</p>`;

  const handleCopyMarkdown = async () => {
    await navigator.clipboard.writeText(dynamicMarkdown || README_COMPONENT_SNIPPET);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleDownloadGif = () => {
    const link = document.createElement('a');
    link.href = '/assets/custom-profile/coding-room.gif';
    link.download = 'coding-room.gif';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const backdropClasses: Record<CanvasBackdrop, string> = {
    'github-dark': 'bg-[#0d1117] border-slate-800 text-[#e6edf3]',
    'github-light': 'bg-[#ffffff] border-slate-300 text-[#1f2328]',
    obsidian: 'bg-[#040508] border-slate-800/80 text-[#e6edf3]',
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-cyan-400">
            Component 05 · assets/custom-profile/coding-room.gif
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
            Hey I&apos;m {config.name} + Animated Coding Room GIF
          </h1>
          <p className="mt-1 text-sm text-slate-400 max-w-2xl">
            Exact 154-frame animated pixel-art GIF from your link bundled locally inside your repo (190KB, 640×360) right below your centered intro heading.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Coding room view mode"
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
            <span>Customize Header</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'markdown'}
            onClick={() => setActiveTab('markdown')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              activeTab === 'markdown'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>README Snippet</span>
          </button>
        </div>
      </div>

      {activeTab !== 'markdown' && (
        <div className={`rounded-xl border transition-colors ${backdropClasses[backdrop]} overflow-hidden`}>
          <div className="px-4 py-3 border-b border-slate-800/70 bg-[#111420] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-mono text-slate-300">640 × 360</span>
              <span aria-hidden="true">·</span>
              <span>154-Frame Original GIF</span>
              <span aria-hidden="true">·</span>
              <span>190 KB Repo Asset</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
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
                aria-pressed={!showSvgFallback}
                onClick={() => setShowSvgFallback((v) => !v)}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showSvgFallback ? 'Viewing: SVG Backup' : 'Viewing: Original GIF'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadGif}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download GIF</span>
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-10 flex flex-col items-center">
            <div className="w-full max-w-[920px] space-y-5">
              {/* Exact Pic #5 Centered Greeting Header */}
              <div
                data-testid="coding-room-heading"
                className={`pb-3 border-b flex items-center justify-center gap-2.5 text-2xl sm:text-3xl font-bold tracking-tight font-display ${
                  backdrop === 'github-light'
                    ? 'border-[#d8dee4] text-[#1f2328]'
                    : 'border-[#21262d] text-[#f0f6fc]'
                }`}
              >
                <span>{config.greetingPrefix}</span>
                <span
                  className="inline-flex items-center shrink-0"
                  dangerouslySetInnerHTML={{ __html: devBadgeMarkup }}
                />
                <span>I&apos;m {config.name}</span>
              </div>

              {/* Exact Animated Coding Room GIF */}
              <div
                data-testid="coding-room-gif-stage"
                className="w-full rounded-xl overflow-hidden border border-slate-800/70 shadow-2xl shadow-black/45"
              >
                {showSvgFallback ? (
                  <div
                    className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
                    dangerouslySetInnerHTML={{ __html: svgFallbackMarkup }}
                  />
                ) : (
                  <img
                    src="/assets/custom-profile/coding-room.gif"
                    alt="Animated pixel-art late-night coding room"
                    className="w-full h-auto block [image-rendering:pixelated]"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'preview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Exact 154-Frame Original GIF</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Fetched directly from your Pinterest pin and stored locally inside your repository so every frame plays smoothly on GitHub.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Zero Broken External Links</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Hosted right at <code className="text-cyan-300 font-mono text-xs">assets/custom-profile/coding-room.gif</code> (190KB) with crisp pixel scaling.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a]">
            <p className="text-xs font-medium text-slate-400">Protected During Auto-Updates</p>
            <p className="mt-1.5 text-sm text-slate-200">
              Your GitHub Actions refresh script keeps this exact GIF intact while auto-updating your 4 live SVG stats cards below it every 12 hours.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'customize' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0e111a] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-base font-semibold text-white font-display">
                Intro Header Settings
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Customize the greeting prefix or display name shown above the animated GIF.
              </p>
            </div>
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Header</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Greeting Prefix</span>
              <input
                type="text"
                value={config.greetingPrefix}
                onChange={(e) => updateField('greetingPrefix', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Display Name</span>
              <input
                type="text"
                value={config.name}
                onChange={(e) => updateField('name', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#090b10] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-500"
              />
            </label>
          </div>
        </div>
      )}

      {activeTab === 'markdown' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-mono text-slate-300">
              README.md · Component 05
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadGif}
                className="px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download coding-room.gif</span>
              </button>
            </div>
          </div>
          <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
            <code>{dynamicMarkdown}</code>
          </pre>
        </div>
      )}
    </section>
  );
}
