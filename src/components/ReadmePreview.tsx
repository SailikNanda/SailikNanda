import { useMemo, useState } from 'react';
import { renderCollectorCardSvg, type CollectorCardConfig } from '../lib/renderCollectorCard';
import { COMPONENT_SLOTS, type NavSectionId } from '../lib/exportTemplates';

interface ReadmePreviewProps {
  config: CollectorCardConfig;
  onSelectSection: (id: NavSectionId) => void;
}

export function ReadmePreview({ config, onSelectSection }: ReadmePreviewProps) {
  const [githubTheme, setGithubTheme] = useState<'dark' | 'light'>('dark');
  const collectorSvg = useMemo(() => renderCollectorCardSvg(config), [config]);

  const isDark = githubTheme === 'dark';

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
          <span>1 of 5 final components installed</span>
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
              className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
              dangerouslySetInnerHTML={{ __html: collectorSvg }}
            />
          </div>

          {/* Upcoming Slots 2, 3, 4 */}
          {COMPONENT_SLOTS.filter((s) => s.index >= 2 && s.index <= 4).map((slot) => (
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
