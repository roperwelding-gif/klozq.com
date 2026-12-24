/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Google Search Console HTML-tag verification code. */
  readonly PUBLIC_GOOGLE_SITE_VERIFICATION?: string;
  /** Bing Webmaster Tools verification code (msvalidate.01). */
  readonly PUBLIC_BING_SITE_VERIFICATION?: string;
  /** Google Tag Manager container id, loaded after a yes. Empty: no question and no analytics. */
  readonly PUBLIC_GTM_ID?: string;
  /** Address of the app, without a slash at the end. Empty means https://app.klozq.com (src/lib/app.ts). */
  readonly PUBLIC_APP_URL?: string;
  /** Address of the product's API, which answers the demo on the home page. Empty: no demo (src/lib/demo.ts). */
  readonly PUBLIC_DEMO_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
