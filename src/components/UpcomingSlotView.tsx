import { ArrowLeft, ImagePlus } from 'lucide-react';
import type { ComponentSlotMeta, NavSectionId } from '../lib/exportTemplates';

interface UpcomingSlotViewProps {
  slot: ComponentSlotMeta;
  onSelectSection: (id: NavSectionId) => void;
}

export function UpcomingSlotView({ slot, onSelectSection }: UpcomingSlotViewProps) {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-medium text-cyan-400">
          Component 0{slot.index} · {slot.targetFile}
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-white font-display">
          {slot.title}
        </h1>
        <p className="mt-1 text-sm text-slate-400 max-w-2xl">{slot.requestedPart}</p>
      </div>

      <div className="rounded-xl border border-dashed border-slate-700/90 bg-[#0e111a] p-8 sm:p-12 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center mx-auto text-cyan-400">
          <ImagePlus className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-1.5 max-w-lg mx-auto">
          <h2 className="text-base font-semibold text-white font-display">
            Waiting for Reference Image #{slot.index}
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">{slot.notes}</p>
        </div>
        <div className="pt-2">
          <button
            type="button"
            onClick={() => onSelectSection('card-1')}
            className="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Collector Profile Card</span>
          </button>
        </div>
      </div>
    </section>
  );
}
