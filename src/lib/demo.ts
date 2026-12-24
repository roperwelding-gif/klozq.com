// The demo on the home page: a visitor enters the website of a company, and the
// product reads it, looks the company up and scores it, without an account.
// The browser asks the product's API for that, at POST /v1/demo/company, a route
// that needs no key and is no part of the API that customers call
// (docs/DESIGN.md §20 of the product's code, the GTM-API repository).
//
// PUBLIC_DEMO_URL (render.yaml) is the address of that API, and the switch.
// Without it the home page has no demo, and /privacy/ and /security/ say
// nothing about one. README.md, "The demo on the home page", has the order in
// which to switch it on and off.
const address = ((import.meta.env?.PUBLIC_DEMO_URL as string | undefined) ?? '').trim().replace(/\/+$/, '');
if (address && !/^https?:\/\/[a-z0-9.-]+(:\d+)?$/i.test(address)) {
  throw new Error(`PUBLIC_DEMO_URL has to be the address of the API alone, like https://api.example.com, not "${address}"`);
}

/** True when the home page has the demo. */
export const HAS_DEMO = address !== '';
/** Where the demo sends its question, or empty without a demo. */
export const DEMO_ENDPOINT = HAS_DEMO ? `${address}/v1/demo/company` : '';
/** What the browser has to be allowed to connect to: render.yaml and src/scripts/consent.ts. */
export const DEMO_ORIGIN = address;
