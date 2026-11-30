export type NavSectionId =
  | 'card-1'
  | 'card-2'
  | 'card-3'
  | 'card-4'
  | 'card-5'
  | 'readme-preview'
  | 'export-push';

export interface ComponentSlotMeta {
  id: 'card-1' | 'card-2' | 'card-3' | 'card-4' | 'card-5';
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
    status: 'awaiting-image',
    requestedPart: 'Isometric contribution city panel showing daily contribution buildings and summary metrics.',
    notes: 'Upload reference image #2 and describe the exact panel area to replace the baseline renderer with a pixel-accurate pure-code SVG.',
  },
  {
    id: 'card-3',
    index: 3,
    title: 'Contribution Activity',
    targetFile: 'assets/custom-profile/activity.svg',
    status: 'awaiting-image',
    requestedPart: 'Contribution activity heatmap panel with yearly contribution total and exact color palette.',
    notes: 'Upload reference image #3 to match exact card framing, typography, grid spacing, and color stops.',
  },
  {
    id: 'card-4',
    index: 4,
    title: 'Behind the Scenes',
    targetFile: 'assets/custom-profile/behind.svg',
    status: 'awaiting-image',
    requestedPart: 'Behind the scenes 26-week panel with shoot/streak stats and warm gold styling.',
    notes: 'Upload reference image #4 to match the exact cinema/gold palette, grid density, and stat typography.',
  },
  {
    id: 'card-5',
    index: 5,
    title: 'Hey I am Sailik Nanda + Art',
    targetFile: 'assets/custom-profile/coding-room.svg',
    status: 'awaiting-image',
    requestedPart: 'Intro headline "Hey I am Sailik Nanda" and the artwork banner directly beneath it.',
    notes: 'Upload reference image #5 to recreate the intro headline layout and custom pure-code artwork below it.',
  },
];

export const README_SNIPPET = `<h1 align="center">Hey 👨‍💻 I’m Sailik Nanda</h1>

<p align="center">
  <img src="https://raw.githubusercontent.com/SailikNanda/SailikNanda/main/assets/custom-profile/coding-room.svg" width="100%" alt="Sailik Nanda hero illustration" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/SailikNanda/SailikNanda/main/assets/custom-profile/collector.svg" width="100%" alt="Sailik Nanda Collector's Edition Profile Card" />
</p>

## The city I built this year

<p align="center">
  <img src="https://raw.githubusercontent.com/SailikNanda/SailikNanda/main/assets/custom-profile/city.svg" width="100%" alt="Isometric contribution city" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/SailikNanda/SailikNanda/main/assets/custom-profile/activity.svg" width="100%" alt="Contribution Activity" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/SailikNanda/SailikNanda/main/assets/custom-profile/behind.svg" width="100%" alt="Behind the Scenes" />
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

export const GIT_PUSH_COMMANDS = `git add assets/custom-profile/collector.svg scripts/render_custom_profile.py scripts/custom-profile-readme.md README.md
git commit -m "Add pure-code Collector's Edition profile card"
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
