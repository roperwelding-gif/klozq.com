// The app, where people sign in, make their API keys and see their usage. It is
// part of the product's code (the GTM-API repository), not of this site.
//
// "Sign in" and "Create account" in the header lead there. So do /sign-in/ and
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

/** Where "Sign in" and "Create account" lead. */
export const SIGN_IN = `${APP_URL}/sign-in`;
export const CREATE_ACCOUNT = `${APP_URL}/create-account`;
