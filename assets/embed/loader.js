// Embed loader for other websites, served by ?bdvb_embed_js=1 (src/Frontend/Embed.php fills in __BASE__ and __PASS__).
(function () {
  var BASE = __BASE__, PASS = __PASS__;
  var origin = new URL(BASE).origin;
  var scripts = document.querySelectorAll('script[src*="bdvb_embed_js"]');
  var here = new URLSearchParams(window.location.search);
  scripts.forEach(function (s) {
    if (s.dataset.bdvbDone) return;
    s.dataset.bdvbDone = '1';
    var u = new URL(BASE);
    ['service', 'category', 'clinic', 'layout', 'flow', 'person', 'start', 'plan', 'gift', 'services', 'group', 'addons'].forEach(function (k) { if (s.dataset[k]) u.searchParams.set(k, s.dataset[k]); });
    PASS.forEach(function (k) { if (here.get(k)) u.searchParams.set(k, here.get(k)); });
    var f = document.createElement('iframe');
    f.src = u.toString();
    f.title = s.dataset.title || 'Book an appointment';
    f.loading = 'lazy';
    f.allow = 'payment; geolocation';
    f.style.cssText = 'display:block;width:100%;border:0;min-height:640px;overflow:hidden;background:transparent';
    s.parentNode.insertBefore(f, s);
    window.addEventListener('message', function (e) {
      if (e.origin === origin && e.source === f.contentWindow && e.data && e.data.type === 'bdvb-embed-height') f.style.height = e.data.h + 'px';
    });
  });
})();
