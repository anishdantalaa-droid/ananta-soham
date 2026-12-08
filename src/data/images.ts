import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/portfolio/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export function photo(file: string): ImageMetadata {
  const hit = Object.entries(files).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '') === file);
  if (!hit) throw new Error(`Photo "${file}" not found in src/assets/portfolio/`);
  return hit[1].default;
}
