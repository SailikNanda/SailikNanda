import { useState } from 'react';
import { Check, Copy, Download, Terminal } from 'lucide-react';
import {
  GITHUB_WORKFLOW_YML,
  GIT_PUSH_COMMANDS,
  README_SNIPPET,
  imageUrlToDataUri,
  triggerFileDownload,
} from '../lib/exportTemplates';
import { renderCollectorCardSvg, type CollectorCardConfig } from '../lib/renderCollectorCard';
import { renderCityCardSvg, type CityCardConfig } from '../lib/renderCityCard';
import { renderActivityCardSvg, type ActivityCardConfig } from '../lib/renderActivityCard';

interface ExportPanelProps {
  config: CollectorCardConfig;
  cityConfig: CityCardConfig;
  activityConfig: ActivityCardConfig;
}

export function ExportPanel({ config, cityConfig, activityConfig }: ExportPanelProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadCollectorSvg = async () => {
    const embeddedAvatar = await imageUrlToDataUri(config.avatarHref);
    const svg = renderCollectorCardSvg({ ...config, avatarHref: embeddedAvatar });
    triggerFileDownload('collector.svg', svg);
  };

  const handleDownloadCitySvg = () => {
    const svg = renderCityCardSvg(cityConfig);
    triggerFileDownload('city.svg', svg);
  };

  const handleDownloadActivitySvg = () => {
    const svg = renderActivityCardSvg(activityConfig);
    triggerFileDownload('activity.svg', svg);
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-medium text-cyan-400">
          Repository Files · Ready for SailikNanda/SailikNanda
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
          Export Pure Code &amp; Push to GitHub
        </h1>
        <p className="mt-1 text-sm text-slate-400 max-w-2xl">
          All three SVGs (<code className="font-mono text-cyan-300">collector.svg</code>,{' '}
          <code className="font-mono text-cyan-300">city.svg</code>,{' '}
          <code className="font-mono text-cyan-300">activity.svg</code>) and{' '}
          <code className="font-mono text-cyan-300">scripts/render_custom_profile.py</code> are saved inside your repository.
        </p>
      </div>

      {/* Direct Downloads */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl border border-slate-800/80 bg-[#0e111a] flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-white font-display">
              01. collector.svg (Base64 Portrait)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Drop into <code className="font-mono text-slate-300">assets/custom-profile/collector.svg</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadCollectorSvg}
            className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-semibold hover:bg-cyan-400 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download collector.svg</span>
          </button>
        </div>

        <div className="p-5 rounded-xl border border-slate-800/80 bg-[#0e111a] flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-white font-display">
              02. city.svg (Isometric 3D City)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Drop into <code className="font-mono text-slate-300">assets/custom-profile/city.svg</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadCitySvg}
            className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-semibold hover:bg-cyan-400 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download city.svg</span>
          </button>
        </div>

        <div className="p-5 rounded-xl border border-slate-800/80 bg-[#0e111a] flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-white font-display">
              03. activity.svg (Contribution Activity)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Drop into <code className="font-mono text-slate-300">assets/custom-profile/activity.svg</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadActivitySvg}
            className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-semibold hover:bg-cyan-400 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download activity.svg</span>
          </button>
        </div>
      </div>

      {/* Git Push Commands */}
      <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-slate-200 inline-flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
            <span>Push to GitHub (SailikNanda/SailikNanda)</span>
          </span>
          <button
            type="button"
            onClick={() => handleCopy('git', GIT_PUSH_COMMANDS)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {copiedId === 'git' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Commands</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
          <code>{GIT_PUSH_COMMANDS}</code>
        </pre>
      </div>

      {/* README.md Snippet */}
      <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex items-center justify-between gap-3">
          <span className="text-xs font-mono text-slate-300">scripts/custom-profile-readme.md</span>
          <button
            type="button"
            onClick={() => handleCopy('readme', README_SNIPPET)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {copiedId === 'readme' ? (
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
        </div>
        <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
          <code>{README_SNIPPET}</code>
        </pre>
      </div>

      {/* GitHub Actions Workflow */}
      <div className="rounded-xl border border-slate-800/80 bg-[#0c0e15] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800/80 bg-[#111420] flex items-center justify-between gap-3">
          <span className="text-xs font-mono text-slate-300">.github/workflows/custom-profile.yml</span>
          <button
            type="button"
            onClick={() => handleCopy('workflow', GITHUB_WORKFLOW_YML)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {copiedId === 'workflow' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Workflow</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
          <code>{GITHUB_WORKFLOW_YML}</code>
        </pre>
      </div>
    </section>
  );
}
