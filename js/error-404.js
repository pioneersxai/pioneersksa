// Simple: on load, send the bad URL to analytics (if GA4 is configured)
if (typeof gtag === 'function') {
  gtag('event', 'page_view', {
    page_title: '404 Error',
    page_location: window.location.href,
    page_path: window.location.pathname
  });
}
