// The app, where people sign in, make their API keys and see their usage.
//
// PUBLIC_APP_URL (render.yaml) is its address, such as https://app.klozq.com. It
// stays empty until the app is open: /sign-in/ and /create-account/ then say how
// it will work. Once it is set, those two pages and the "Sign in" link in the
// header lead to the app. README.md, "The app", says what else changes that day.
export const APP_URL = (import.meta.env.PUBLIC_APP_URL ?? '').trim().replace(/\/+$/, '');

export const SIGN_IN_PATH = '/sign-in/';
export const CREATE_ACCOUNT_PATH = '/create-account/';

/** Where "Sign in" and "Create an account" lead. */
export const SIGN_IN = APP_URL ? `${APP_URL}/sign-in` : SIGN_IN_PATH;
export const CREATE_ACCOUNT = APP_URL ? `${APP_URL}/create-account` : CREATE_ACCOUNT_PATH;
