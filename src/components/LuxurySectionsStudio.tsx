import { useMemo, useState } from 'react';
import { Download, RotateCcw, Sparkles } from 'lucide-react';
import {
  LUXURY_FINISHES,
  renderAboutBioSvg,
  renderProjectsShowcaseSvg,
  renderSkillsShowcaseSvg,
  type BioShowcaseConfig,
  type LuxuryFinishId,
} from '../lib/renderBioShowcase';
import { triggerFileDownload } from '../lib/exportTemplates';
import { Tilt3DCard } from './Tilt3DCard';

type LuxuryCardTab = 'about' | 'projects' | 'skills';

interface LuxurySectionsStudioProps {
  config: BioShowcaseConfig;
  onChange: (next: BioShowcaseConfig) => void;
  onReset: () => void;
}

const FINISH_LIST = Object.values(LUXURY_FINISHES);

export function LuxurySectionsStudio({
  config,
  onChange,
  onReset,
}: LuxurySectionsStudioProps) {
  const [activeCard, setActiveCard] = useState<LuxuryCardTab>('about');

  const finish: LuxuryFinishId = config.finish ?? 'neon-cyan';
  const aboutSvg = useMemo(() => renderAboutBioSvg(config), [config]);
  const projectsSvg = useMemo(
    () => renderProjectsShowcaseSvg({ animated: config.animated, finish }),
    [config.animated, finish]
  );
  const skillsSvg = useMemo(
    () => renderSkillsShowcaseSvg({ animated: config.animated, finish }),
    [config.animated, finish]
  );

  const activeSvg =
    activeCard === 'about' ? aboutSvg : activeCard === 'projects' ? projectsSvg : skillsSvg;
  const activeFilename =
    activeCard === 'about'
      ? 'about-bio.svg'
      : activeCard === 'projects'
        ? 'projects-showcase.svg'
        : 'skills-showcase.svg';

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-cyan-300/90">
            07. 3D Illuminated Neon Typography · Embedded WOFF2 Fonts
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
            About, Projects &amp; Skills — 3D Neon Cards
          </h1>
          <p className="mt-1 text-sm text-slate-400 max-w-2xl">
            Single-color glowing 3D extruded Cinzel display serif and neon Parisienne script paired
            with high-contrast Plus Jakarta Sans readability — zero color gradients, embedded as
            self-contained WOFF2 fonts inside each standalone SVG.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-2 rounded-lg border border-slate-700/80 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => triggerFileDownload(activeFilename, activeSvg)}
            className="px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 hover:bg-cyan-300 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download {activeFilename}</span>
          </button>
        </div>
      </div>

      {/* Section selector tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Select 3D neon README section"
          className="inline-flex items-center rounded-lg bg-[#111420] p-1 border border-slate-800"
        >
          {(
            [
              { id: 'about', label: 'About Sailik' },
              { id: 'projects', label: 'Featured & Public Projects' },
              { id: 'skills', label: 'Skills & Tech Stack' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeCard === tab.id}
              onClick={() => setActiveCard(tab.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeCard === tab.id
                  ? 'bg-slate-800 text-cyan-200 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={config.animated}
            onChange={(e) => onChange({ ...config, animated: e.target.checked })}
            className="rounded border-slate-700 bg-slate-900 text-cyan-400 focus:ring-cyan-400"
          />
          <span>3D Levitation &amp; Neon Glow Pulse</span>
        </label>
      </div>

      {/* Live 3D Interactive Stage */}
      <div className="rounded-2xl border border-slate-800/80 bg-[#04060c] p-4 sm:p-6">
        <Tilt3DCard enabled={config.animated} testId="luxury-studio-preview">
          <div
            className="w-full [&>svg]:w-full [&>svg]:h-auto [&>svg]:block"
            dangerouslySetInnerHTML={{ __html: activeSvg }}
          />
        </Tilt3DCard>
      </div>

      {/* Single-Color Neon Light Selector */}
      <div className="rounded-xl border border-slate-800/80 bg-[#0e111a] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-white">Single-Color 3D Neon Light</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FINISH_LIST.map((item) => {
            const isSelected = finish === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange({ ...config, finish: item.id })}
                className={`text-left p-4 rounded-xl border transition-colors ${
                  isSelected
                    ? 'border-cyan-400/70 bg-slate-900/90'
                    : 'border-slate-800 bg-[#0b0e17] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">{item.label}</span>
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0"
                    style={{
                      backgroundColor: item.neon,
                      boxShadow: `0 0 10px ${item.neon}`,
                    }}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* About Section Text Customization */}
      {activeCard === 'about' && (
        <div className="rounded-xl border border-slate-800/80 bg-[#0e111a] p-5 space-y-4">
          <h2 className="text-sm font-semibold text-white">About Card Content</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Display Name</span>
              <input
                type="text"
                value={config.name}
                onChange={(e) => onChange({ ...config, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090c14] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400/60"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">3D Crest Seal Label</span>
              <input
                type="text"
                value={config.statusPill}
                onChange={(e) => onChange({ ...config, statusPill: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090c14] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400/60"
              />
            </label>
            <label className="block space-y-1.5 md:col-span-2">
              <span className="text-xs font-medium text-slate-400">Editorial Subtitle</span>
              <input
                type="text"
                value={config.tagline}
                onChange={(e) => onChange({ ...config, tagline: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090c14] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400/60"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Education Plaque</span>
              <input
                type="text"
                value={config.education}
                onChange={(e) => onChange({ ...config, education: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090c14] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400/60"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Building Plaque</span>
              <input
                type="text"
                value={config.building}
                onChange={(e) => onChange({ ...config, building: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090c14] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400/60"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Focus Plaque</span>
              <input
                type="text"
                value={config.focus}
                onChange={(e) => onChange({ ...config, focus: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090c14] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400/60"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-400">Location Plaque</span>
              <input
                type="text"
                value={config.location}
                onChange={(e) => onChange({ ...config, location: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#090c14] border border-slate-800 text-sm text-white focus:outline-none focus:border-cyan-400/60"
              />
            </label>
          </div>
        </div>
      )}

      {/* Quick Download All 3 Neon SVGs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'about-bio.svg', desc: '3D Neon About & Editorial Bio', svg: aboutSvg },
          { title: 'projects-showcase.svg', desc: '3D Neon ERA & Public Projects', svg: projectsSvg },
          { title: 'skills-showcase.svg', desc: '3D Neon Skills & Tech Stack Matrix', svg: skillsSvg },
        ].map((item) => (
          <div
            key={item.title}
            className="p-4 rounded-xl border border-slate-800/80 bg-[#0e111a] flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-xs font-mono text-cyan-200 truncate">{item.title}</p>
              <p className="text-xs text-slate-400 truncate mt-0.5">{item.desc}</p>
            </div>
            <button
              type="button"
              onClick={() => triggerFileDownload(item.title, item.svg)}
              aria-label={`Download ${item.title}`}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Save</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
