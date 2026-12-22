// The one source of truth for build-wide settings, shared by astro.config.mjs,
// the scripts in scripts/ and tools/, and (through import.meta.env.SITE) every
// file under src/.
//
// SITE_URL: the public origin of the site, without a trailing slash.
//   1. SITE_URL, when set. render.yaml sets it to the site's own domain, so
//      every canonical link, the sitemap and the share cards use that domain,
//      even while the site also answers at its onrender.com address.
//   2. RENDER_EXTERNAL_URL: Render sets it during builds to the service's full
//      onrender.com URL. Only used if SITE_URL is ever removed.
//   3. The site's own domain otherwise (local builds).
// Note: .env files are NOT read here. Export SITE_URL in the shell to build
// for another address (SITE_URL=https://example.com npm run build).
const raw =
  process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://klozq.com';

export const SITE_URL = raw.trim().replace(/\/+$/, '');

if (!/^https?:\/\/[^/\s]+$/.test(SITE_URL)) {
  throw new Error(
    `site.config.mjs: SITE_URL must be an origin like https://example.com (no path), got "${raw}"`,
  );
}

/**
 * Strict builds turn warnings (SEO entry problems, voice lint) into build
 * failures. Render sets RENDER=true, most CI systems set CI=true, and STRICT=1
 * forces it locally: `STRICT=1 npm run build`.
 */
export function isStrictBuild(env = process.env) {
  return env.RENDER === 'true' || env.CI === 'true' || env.STRICT === '1';
}
