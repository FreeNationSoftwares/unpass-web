/* Android visitors: small "Get the app" bar at the top (dismissible) +
   a helper the tools use to show an app card after a result.
   Install source shows in Play Console thanks to the referrer tag. */
(function () {
  var PLAY = 'https://play.google.com/store/apps/details?id=com.unpassapp.unpass';
  var isAndroid = /Android/i.test(navigator.userAgent);
  function link(medium) {
    return PLAY + '&referrer=' + encodeURIComponent('utm_source=unpasstools&utm_medium=' + medium);
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  window.unpassApp = {
    isAndroid: isAndroid,
    link: link,
    // HTML card shown under a finished result (Android only)
    card: function () {
      if (!isAndroid) return '';
      return '<a class="appres" href="' + link('result') + '" target="_blank" rel="noopener">' +
        '<img src="assets/img/logo-96.webp" alt="" width="44" height="44" onerror="this.style.display=\'none\'">' +
        '<span><b>Do it in 1 tap next time</b><small>Get the free PDF Kitchen app · scanner, sign &amp; more</small></span>' +
        '<em>GET</em></a>';
    }
  };

  if (!isAndroid) return;
  var shut = Number(get('appbar_closed') || 0);
  if (Date.now() - shut < 7 * 864e5) return; // closed in the last 7 days
  function show() {
    var bar = document.createElement('div');
    bar.className = 'appbar';
    bar.innerHTML =
      '<button class="x" aria-label="Close">×</button>' +
      '<img src="assets/img/logo-96.webp" alt="" width="40" height="40" onerror="this.style.display=\'none\'">' +
      '<span><b>PDF Kitchen app</b><small>Faster · works on your phone · free</small></span>' +
      '<a href="' + link('topbar') + '" target="_blank" rel="noopener">GET</a>';
    bar.querySelector('.x').onclick = function () { set('appbar_closed', String(Date.now())); bar.remove(); };
    document.body.prepend(bar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
