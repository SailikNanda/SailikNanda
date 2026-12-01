export type NavSectionId =
  | 'card-1'
  | 'card-2'
  | 'card-3'
  | 'card-4'
  | 'card-5'
  | 'card-6'
  | 'readme-preview'
  | 'export-push';

export interface ComponentSlotMeta {
  id: 'card-1' | 'card-2' | 'card-3' | 'card-4' | 'card-5' | 'card-6';
  index: number;
  title: string;
  targetFile: string;
  status: 'ready' | 'awaiting-image';
  requestedPart: string;
  notes: string;
}

export const COMPONENT_SLOTS: ComponentSlotMeta[] = [
  {
    id: 'card-1',
    index: 1,
    title: 'Collector Profile Card',
    targetFile: 'assets/custom-profile/collector.svg',
    status: 'ready',
    requestedPart: 'Profile card with portrait photo, username, holographic border, language power rows, and 2×2 GitHub stats.',
    notes: 'Rebuilt 100% in pure SVG code and synced to scripts/render_custom_profile.py for automatic 12-hour GitHub Actions refreshes.',
  },
  {
    id: 'card-2',
    index: 2,
    title: 'The City I Built This Year',
    targetFile: 'assets/custom-profile/city.svg',
    status: 'ready',
    requestedPart: 'Isometric 3D contribution city panel showing daily contribution buildings and summary metrics.',
    notes: 'Rebuilt 100% in pure isometric SVG code from your live 53-week GitHub calendar and synced to scripts/render_custom_profile.py.',
  },
  {
    id: 'card-3',
    index: 3,
    title: 'Contribution Activity',
    targetFile: 'assets/custom-profile/activity.svg',
    status: 'ready',
    requestedPart: 'Contribution activity heatmap panel with yearly contribution total and exact aurora cyan palette.',
    notes: 'Rebuilt 100% in pure SVG code from Pic #3 using your live 53-week GitHub calendar and synced to scripts/render_custom_profile.py.',
  },
  {
    id: 'card-4',
    index: 4,
    title: 'Behind the Scenes',
    targetFile: 'assets/custom-profile/behind.svg',
    status: 'ready',
    requestedPart: 'Behind the scenes 26-week panel with Days on Set, Longest Shoot, Scenes This Year, and warm cinema gold styling.',
    notes: 'Rebuilt 100% in pure SVG code from Pic #4 using your live 26-week GitHub calendar and synced to scripts/render_custom_profile.py.',
  },
  {
    id: 'card-5',
    index: 5,
    title: 'Hey I am Sailik Nanda + Art',
    targetFile: 'assets/custom-profile/coding-room.gif',
    status: 'ready',
    requestedPart: 'Intro headline "Hey I\'m Sailik Nanda" and the original 154-frame animated coding room GIF beneath it.',
    notes: 'Bundled locally as assets/custom-profile/coding-room.gif (190KB, 640×360, 154 frames) so it animates smoothly and never breaks on GitHub.',
  },
  {
    id: 'card-6',
    index: 6,
    title: 'Midnight Desk Closing Banner',
    targetFile: 'assets/custom-profile/midnight-desk.svg',
    status: 'ready',
    requestedPart: 'Cinema-framed Keep Coding · Keep Growing midnight developer desk showcase closing the profile.',
    notes: 'Placed right after Behind the Scenes to bridge your cool cyan/midnight cards and warm cinema-gold card into a cohesive finale.',
  },
];

export const README_SNIPPET = `<h1 align="center">Hey 👨‍💻 I'm Sailik Nanda</h1>

<p align="center">
  <img src="./assets/custom-profile/coding-room.gif" width="100%" alt="Animated pixel-art late-night coding room" />
</p>

<p align="center">
  <img src="./assets/custom-profile/collector.svg" width="100%" alt="Sailik Nanda Collector's Edition Profile Card" />
</p>

## The city I built this year

<p align="center">
  <img src="./assets/custom-profile/city.svg" width="100%" alt="The city I built this year — isometric contribution city" />
</p>

<p align="center">
  <img src="./assets/custom-profile/activity.svg" width="100%" alt="Contribution Activity" />
</p>

<p align="center">
  <img src="./assets/custom-profile/behind.svg" width="100%" alt="Behind the Scenes — 26 weeks" />
</p>

<p align="center">
  <img src="./assets/custom-profile/midnight-desk.svg" width="100%" alt="Keep Coding. Keep Growing. — Late-night developer desk showcase" />
</p>

<p align="center">
  <a href="https://github.com/SailikNanda">GitHub</a> · <a href="https://era-ai-os.vercel.app">Website</a>
</p>`;

export const GITHUB_WORKFLOW_YML = `name: Custom profile cards
on:
  workflow_dispatch:
  push:
    paths:
      - scripts/render_custom_profile.py
      - .github/workflows/custom-profile.yml
  schedule:
    - cron: '17 */12 * * *'
permissions:
  contents: write
jobs:
  render:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Render cards
        env:
          GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
          PROFILE_TOKEN: \${{ secrets.PROFILE_TOKEN }}
        run: python3 scripts/render_custom_profile.py
      - name: Publish
        run: |
          cp scripts/custom-profile-readme.md README.md
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add assets/custom-profile README.md
          git diff --cached --quiet || git commit -m "Refresh custom profile cards"
          git push`;

export const GIT_PUSH_COMMANDS = `git add assets/custom-profile/coding-room.gif assets/custom-profile/collector.svg assets/custom-profile/city.svg assets/custom-profile/activity.svg assets/custom-profile/behind.svg assets/custom-profile/midnight-desk.jpg assets/custom-profile/midnight-desk.svg scripts/render_custom_profile.py scripts/custom-profile-readme.md README.md
git commit -m "Complete all 6 GitHub profile components with animated GIF and Midnight Desk closing banner"
git push origin main`;

export async function imageUrlToDataUri(url: string): Promise<string> {
  if (!url || url.startsWith('data:')) return url;
  const response = await fetch(url);
  if (!response.ok) return url;
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : url);
    reader.onerror = () => reject(new Error('Failed to encode image as data URI'));
    reader.readAsDataURL(blob);
  });
}

export function triggerFileDownload(filename: string, content: string, mimeType = 'image/svg+xml;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
