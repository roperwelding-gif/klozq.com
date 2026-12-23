// The founder's photo, once the owner has added one. It is a file, not a field:
// put it at src/assets/founder.jpg (or .jpeg, .png, .webp, .avif) and /about/
// shows it in the box next to "Who runs". Until then this is null, and the box
// shows the founder's initials. Never put a stand-in picture there.
//
// Keep the file name: the build guard stops on the founder's first name alone,
// and a file name ends up in the address of the picture. Astro makes the small
// versions that the pages load (src/components/company/Portrait.astro), so the
// original can be large. It is not copied to the site, and neither are the
// place and the camera that a phone writes into a photo. They do stay in the
// file in this repository, which is public: take them out before you commit it.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/founder.{jpg,jpeg,png,webp,avif}', { eager: true });

export const FOUNDER_PHOTO: ImageMetadata | null = Object.values(files)[0]?.default ?? null;

/**
 * The size of the original, to work out how large a version a page needs.
 * Read it here and never from the import itself. Astro counts a read of
 * `width` or `src` on the import as a link to the original file, and then
 * publishes that file next to the small versions. `clone` is the plain copy
 * that Astro's own image code reads for the same reason.
 */
export function photoSize(photo: ImageMetadata): { width: number; height: number } {
  const plain = (photo as ImageMetadata & { clone?: ImageMetadata }).clone ?? photo;
  return { width: plain.width, height: plain.height };
}
