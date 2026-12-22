// Google Tag Manager loader. BaseLayout includes this file only when
// PUBLIC_GTM_ID is set at build time, and passes the container id in
// <meta name="gtm-id">. It is a file (not an inline snippet) so the site's
// Content-Security-Policy needs no 'unsafe-inline'. Turning analytics on also
// needs CSP changes: see README.md, "Analytics".
(function () {
  var meta = document.querySelector('meta[name="gtm-id"]');
  var id = meta && meta.getAttribute('content');
  if (!id || !/^GTM-[A-Z0-9]+$/.test(id)) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(id);
  document.head.appendChild(script);
})();
