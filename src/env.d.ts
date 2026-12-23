/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Web3Forms access key for the waitlist form. Empty: the form renders disabled. */
  readonly PUBLIC_WEB3FORMS_KEY?: string;
  /** Google Search Console HTML-tag verification code. */
  readonly PUBLIC_GOOGLE_SITE_VERIFICATION?: string;
  /** Bing Webmaster Tools verification code (msvalidate.01). */
  readonly PUBLIC_BING_SITE_VERIFICATION?: string;
  /** Google Tag Manager container id, loaded after a yes. Empty: no question and no analytics. */
  readonly PUBLIC_GTM_ID?: string;
  /** Address of the app, without a slash at the end. Empty means https://app.klozq.com (src/lib/app.ts). */
  readonly PUBLIC_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
