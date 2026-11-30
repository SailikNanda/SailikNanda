import { useState } from 'react';
import { Download } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { CollectorCardStudio } from './components/CollectorCardStudio';
import { CityCardStudio } from './components/CityCardStudio';
import { ActivityCardStudio } from './components/ActivityCardStudio';
import { ReadmePreview } from './components/ReadmePreview';
import { ExportPanel } from './components/ExportPanel';
import { UpcomingSlotView } from './components/UpcomingSlotView';
import {
  DEFAULT_SAILIK_CONFIG,
  renderCollectorCardSvg,
  type CollectorCardConfig,
} from './lib/renderCollectorCard';
import {
  DEFAULT_CITY_CONFIG,
  renderCityCardSvg,
  type CityCardConfig,
} from './lib/renderCityCard';
import {
  DEFAULT_ACTIVITY_CONFIG,
  renderActivityCardSvg,
  type ActivityCardConfig,
} from './lib/renderActivityCard';
import {
  COMPONENT_SLOTS,
  imageUrlToDataUri,
  triggerFileDownload,
  type NavSectionId,
} from './lib/exportTemplates';

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('card-3');
  const [cardConfig, setCardConfig] = useState<CollectorCardConfig>(DEFAULT_SAILIK_CONFIG);
  const [cityConfig, setCityConfig] = useState<CityCardConfig>(DEFAULT_CITY_CONFIG);
  const [activityConfig, setActivityConfig] = useState<ActivityCardConfig>(DEFAULT_ACTIVITY_CONFIG);
  const [downloading, setDownloading] = useState(false);

  const downloadLabel =
    activeSection === 'card-2'
      ? 'Download city.svg'
      : activeSection === 'card-3'
        ? 'Download activity.svg'
        : 'Download collector.svg';

  const handleQuickDownload = async () => {
    setDownloading(true);
    try {
      if (activeSection === 'card-2') {
        triggerFileDownload('city.svg', renderCityCardSvg(cityConfig));
      } else if (activeSection === 'card-3') {
        triggerFileDownload('activity.svg', renderActivityCardSvg(activityConfig));
      } else {
        const embeddedAvatar = await imageUrlToDataUri(cardConfig.avatarHref);
        const standaloneSvg = renderCollectorCardSvg({
          ...cardConfig,
          avatarHref: embeddedAvatar,
        });
        triggerFileDownload('collector.svg', standaloneSvg);
      }
    } finally {
      setDownloading(false);
    }
  };

  const activeUpcomingSlot = COMPONENT_SLOTS.find(
    (slot) => slot.id === activeSection && slot.status === 'awaiting-image'
  );

  const breadcrumbLabel = (() => {
    if (activeSection === 'readme-preview') return 'Full README Preview';
    if (activeSection === 'export-push') return 'Export & GitHub Push';
    const found = COMPONENT_SLOTS.find((slot) => slot.id === activeSection);
    return found ? `0${found.index}. ${found.title}` : 'Collector Profile Card';
  })();

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100 flex flex-col">
      {/* Top Bar: Breadcrumb on left + 1 Primary Action on right */}
      <header className="h-14 px-5 border-b border-slate-800/80 bg-[#0c0e15] flex items-center justify-between gap-6 shrink-0">
        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="font-semibold text-white font-display whitespace-nowrap shrink-0">
            SailikNanda
          </span>
          <span className="text-slate-600" aria-hidden="true">
            /
          </span>
          <span className="text-slate-400 whitespace-nowrap shrink-0 hidden sm:inline">
            Profile README
          </span>
          <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
            /
          </span>
          <span className="text-slate-200 truncate">{breadcrumbLabel}</span>
        </div>

        <button
          type="button"
          onClick={handleQuickDownload}
          disabled={downloading}
          className="px-3.5 py-1.5 rounded-lg bg-cyan-500 text-slate-950 hover:bg-cyan-400 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{downloadLabel}</span>
        </button>
      </header>

      {/* Main Workspace Canvas */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        <Sidebar activeSection={activeSection} onSelectSection={setActiveSection} />

        <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 overflow-y-auto">
          <div className="max-w-[1060px] mx-auto">
            {activeSection === 'card-1' && (
              <CollectorCardStudio
                config={cardConfig}
                onChange={setCardConfig}
                onReset={() => setCardConfig(DEFAULT_SAILIK_CONFIG)}
              />
            )}
            {activeSection === 'card-2' && (
              <CityCardStudio
                config={cityConfig}
                onChange={setCityConfig}
                onReset={() => setCityConfig(DEFAULT_CITY_CONFIG)}
              />
            )}
            {activeSection === 'card-3' && (
              <ActivityCardStudio
                config={activityConfig}
                onChange={setActivityConfig}
                onReset={() => setActivityConfig(DEFAULT_ACTIVITY_CONFIG)}
              />
            )}
            {activeUpcomingSlot && (
              <UpcomingSlotView
                slot={activeUpcomingSlot}
                onSelectSection={setActiveSection}
              />
            )}
            {activeSection === 'readme-preview' && (
              <ReadmePreview
                config={cardConfig}
                cityConfig={cityConfig}
                activityConfig={activityConfig}
                onSelectSection={setActiveSection}
              />
            )}
            {activeSection === 'export-push' && (
              <ExportPanel
                config={cardConfig}
                cityConfig={cityConfig}
                activityConfig={activityConfig}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
