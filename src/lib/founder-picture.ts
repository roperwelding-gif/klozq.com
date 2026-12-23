// The founder's picture: src/assets/founder.jpg, an illustrated portrait that
// the owner supplied. /about/ shows it in the round frame next to "Who runs",
// and the founder's JSON-LD names it. To change it, replace the file (.jpeg,
// .png, .webp and .avif work too) with a picture from the owner, never with a
// stand-in. Without the file this is null, and the frame shows the founder's
// initials.
//
// The frame is a circle, so the file is a square with the head in the middle.
// The file now there is cut from a round picture, a few pixels inside its
// edge, and its corners are the dark background around that circle. The frame
// hides them.
//
// Keep the file name: the build guard stops on the founder's first name alone,
// and a file name ends up in the address of the picture. Astro makes the small
// versions that the pages load (src/components/company/Portrait.astro), so the
// original can be large. It is not copied to the site, and neither are the
// place and the camera that a phone writes into a photo. They do stay in the
// file in this repository, which is public: take them out before you commit it.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/founder.{jpg,jpeg,png,webp,avif}', { eager: true });

export const FOUNDER_PICTURE: ImageMetadata | null = Object.values(files)[0]?.default ?? null;

/**
 * What the picture is, for the start of its alt text: "Illustrated portrait
 * of <name>, <role>". Say 'Photo' when a photograph takes its place.
 */
export const FOUNDER_PICTURE_KIND = 'Illustrated portrait';

/**
 * The size of the original, to work out how large a version a page needs.
 * Read it here and never from the import itself. Astro counts a read of
 * `width` or `src` on the import as a link to the original file, and then
 * publishes that file next to the small versions. `clone` is the plain copy
 * that Astro's own image code reads for the same reason.
 */
export function pictureSize(picture: ImageMetadata): { width: number; height: number } {
  const plain = (picture as ImageMetadata & { clone?: ImageMetadata }).clone ?? picture;
  return { width: plain.width, height: plain.height };
}
