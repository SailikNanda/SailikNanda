import { Check, Clock, Code2, Eye, Layers } from 'lucide-react';
import { COMPONENT_SLOTS, type NavSectionId } from '../lib/exportTemplates';

interface SidebarProps {
  activeSection: NavSectionId;
  onSelectSection: (id: NavSectionId) => void;
}

export function Sidebar({ activeSection, onSelectSection }: SidebarProps) {
  const readyCount = COMPONENT_SLOTS.filter((slot) => slot.status === 'ready').length;

  return (
    <aside className="w-full lg:w-[272px] shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800/80 bg-[#0c0e15] flex flex-col">
      <div className="px-5 py-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <img
            src="/avatar.png"
            alt="Sailik Nanda avatar"
            className="w-9 h-9 rounded-lg object-cover border border-slate-700/80 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate font-display">SailikNanda</p>
            <p className="text-xs text-slate-400 truncate font-mono tabular-nums">
              {readyCount} of {COMPONENT_SLOTS.length} components built
            </p>
          </div>
        </div>
      </div>

      <nav className="p-3 flex-1 space-y-6 overflow-y-auto" aria-label="Profile README components">
        <div>
          <p className="px-2.5 mb-2 text-xs font-medium text-slate-500">
            README Components
          </p>
          <ul className="space-y-1">
            {COMPONENT_SLOTS.map((slot) => {
              const isActive = activeSection === slot.id;
              const isReady = slot.status === 'ready';
              return (
                <li key={slot.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSection(slot.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-150 flex items-start gap-2.5 ${
                      isActive
                        ? 'bg-slate-800/90 text-white'
                        : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
                    }`}
                  >
                    <span className="mt-0.5 text-xs font-mono tabular-nums text-slate-500 shrink-0">
                      0{slot.index}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium leading-tight truncate">
                        {slot.title}
                      </span>
                      <span
                        className={`mt-1 flex items-center gap-1.5 text-xs ${
                          isReady ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        {isReady ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Exact code ready</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Awaiting pic #{slot.index}</span>
                          </>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-800/80">
          <p className="px-2.5 mb-2 text-xs font-medium text-slate-500">
            Assembly &amp; Delivery
          </p>
          <ul className="space-y-1">
            <li>
              <button
                type="button"
                onClick={() => onSelectSection('readme-preview')}
                aria-current={activeSection === 'readme-preview' ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-150 flex items-center gap-2.5 text-sm font-medium ${
                  activeSection === 'readme-preview'
                    ? 'bg-slate-800/90 text-white'
                    : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
                }`}
              >
                <Eye className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="truncate">Full README Preview</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onSelectSection('export-push')}
                aria-current={activeSection === 'export-push' ? 'page' : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors duration-150 flex items-center gap-2.5 text-sm font-medium ${
                  activeSection === 'export-push'
                    ? 'bg-slate-800/90 text-white'
                    : 'text-slate-300 hover:bg-slate-800/40 hover:text-white'
                }`}
              >
                <Code2 className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="truncate">Export &amp; GitHub Push</span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <div className="px-5 py-4 border-t border-slate-800/80 text-xs text-slate-500 flex items-center gap-2">
        <Layers className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
        <span>Pure SVG · Zero screenshots</span>
      </div>
    </aside>
  );
}
