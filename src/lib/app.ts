// The app, where people make an account, sign in, make their API keys, buy
// credits and see their usage. It is part of the product's code (the GTM-API
// repository), not of this site.
//
// Every "Sign in" button leads there (src/components/SignInButton.astro), and
// running text links to its page for a new account. So do /sign-in/ and
// /create-account/, which only forward (src/layouts/ForwardLayout.astro).
// PUBLIC_APP_URL (render.yaml) can name another address, such as a test stage.
// README.md, "The app".
const OPEN_AT = 'https://app.klozq.com';

export const APP_URL = (((import.meta.env?.PUBLIC_APP_URL as string | undefined) ?? '').trim() || OPEN_AT).replace(/\/+$/, '');
/** The address as a page prints it, without https://. */
export const APP_HOST = APP_URL.replace(/^https?:\/\//, '');

/** The pages of this site that forward to the app. */
export const SIGN_IN_PATH = '/sign-in/';
export const CREATE_ACCOUNT_PATH = '/create-account/';

/** The app's sign-in page, where a new address starts an account, and its page for a new account. */
export const SIGN_IN = `${APP_URL}/sign-in`;
export const CREATE_ACCOUNT = `${APP_URL}/create-account`;
