import type { ImageMetadata } from 'astro';

const figureModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/figures/*.jpg',
  { eager: true }
);

const figureAssetMap = new Map<string, ImageMetadata>();
for (const [filepath, mod] of Object.entries(figureModules)) {
  const filename = filepath.split('/').pop();
  if (filename && mod?.default) {
    figureAssetMap.set(filename, mod.default);
  }
}

export function getFigureAsset(filename: string): ImageMetadata | undefined {
  return figureAssetMap.get(filename);
}

export function getLoadedFigureCount(): number {
  return figureAssetMap.size;
}
