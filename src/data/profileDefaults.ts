import type { CollectorCardData } from '../generators/collectorCard';

export const DEFAULT_COLLECTOR_DATA: CollectorCardData = {
  name: 'Sailik Nanda',
  username: 'sailiknanda',
  editionYear: 2026,
  subtitle: 'JavaScript · Python developer',
  rarity: 'COMMON',
  repoCount: 6,
  sinceYear: 2025,
  stars: 10,
  followers: 1,
  contributions: 1913,
  dayStreak: 3,
  languages: [
    { name: 'JavaScript', pwr: 41 },
    { name: 'Python', pwr: 31 },
    { name: 'CSS', pwr: 13 },
  ],
  avatarHref: '/avatar.png',
};

export interface ReadmeComponentSlot {
  id: 'collector' | 'city' | 'activity' | 'behind' | 'hero';
  order: string;
  title: string;
  subtitle: string;
  assetFile: string;
  status: 'ready' | 'awaiting-image';
  imagePromptHint: string;
}

export const README_COMPONENT_SLOTS: ReadmeComponentSlot[] = [
  {
    id: 'collector',
    order: '01',
    title: 'Collector Profile Card',
    subtitle: 'Holographic 3D trading card + stats grid',
    assetFile: 'assets/custom-profile/collector.svg',
    status: 'ready',
    imagePromptHint: 'Built from Image #1 — exact pure-SVG code & Python GitHub Action renderer',
  },
  {
    id: 'city',
    order: '02',
    title: 'The City I Built This Year',
    subtitle: 'Isometric 3D contribution skyline panel',
    assetFile: 'assets/custom-profile/city.svg',
    status: 'awaiting-image',
    imagePromptHint: 'Send Image #2 to rebuild this panel in pixel-accurate SVG code',
  },
  {
    id: 'activity',
    order: '03',
    title: 'Contribution Activity',
    subtitle: 'Full-year glowing contribution grid card',
    assetFile: 'assets/custom-profile/activity.svg',
    status: 'awaiting-image',
    imagePromptHint: 'Send Image #3 to rebuild this panel in pixel-accurate SVG code',
  },
  {
    id: 'behind',
    order: '04',
    title: 'Behind the Scenes',
    subtitle: '26-week golden cinematic shoot stats panel',
    assetFile: 'assets/custom-profile/behind.svg',
    status: 'awaiting-image',
    imagePromptHint: 'Send Image #4 to rebuild this panel in pixel-accurate SVG code',
  },
  {
    id: 'hero',
    order: '05',
    title: 'Intro Banner & Visual',
    subtitle: 'Hey I am Sailik Nanda + hero artwork below',
    assetFile: 'assets/custom-profile/coding-room.svg',
    status: 'awaiting-image',
    imagePromptHint: 'Send Image #5 to rebuild the header and artwork below it in pure code',
  },
];
