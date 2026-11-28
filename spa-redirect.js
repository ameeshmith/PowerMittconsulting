(function (l) {
  // Clickjacking guard. GitHub Pages cannot send X-Frame-Options, so refuse to run framed.
  if (window.top !== window.self) {
    try { window.top.location.href = l.href; } catch (e) { document.documentElement.style.display = 'none'; }
    return;
  }
  // Redirect legacy github.io domain to canonical custom domain
  if (l.hostname === 'ameeshmith.github.io') {
    var subPath = l.pathname.replace(/^\/PowerMittconsulting\/?/, '/');
    l.replace('https://powermitt.com.au' + subPath + l.search + l.hash);
    return;
  }
  // Single Page Apps for GitHub Pages
  // MIT License https://github.com/rafgraph/spa-github-pages
  if (l.search[1] === '/') {
    var decoded = l.search.slice(1).split('&').map(function (s) {
      return s.replace(/~and~/g, '&');
    });
    var basePath = l.pathname.endsWith('/') ? l.pathname.slice(0, -1) : l.pathname;
    var routePath = decoded[0].startsWith('/') ? decoded[0] : '/' + decoded[0];
    var query = decoded.slice(1).join('&');
    window.history.replaceState(null, null, basePath + routePath + (query ? '?' + query : '') + l.hash);
  }
}(window.location));
