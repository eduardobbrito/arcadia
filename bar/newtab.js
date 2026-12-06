// Chrome's new tab page, replaced by Arcadia's command bar.
//
// Chrome keeps the keyboard in its address bar on an extension's new tab page, so this
// page moves straight on to the command bar's own page, which does get the keyboard.
// It is painted in the last space's colour first, so the new tab never flashes white.
// With the "over the page" style, the service worker closes this tab instead and shows
// the bar over the page you were on; if it has not done so in a moment, this page
// carries on to the bar.

(() => {
  let style = 'tab';
  try {
    const paint = localStorage.getItem('arcadia:paint');
    if (paint) document.documentElement.style.background = paint;
    style = localStorage.getItem('arcadia:newtab') || 'tab';
  } catch {}
  const go = () => location.replace('bar.html?mode=tab');
  if (style === 'overlay') setTimeout(go, 1200);
  else go();
})();
