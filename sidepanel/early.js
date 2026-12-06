// Sets the sidebar's colours before anything else loads, so opening it never flashes
// the wrong ones. sidepanel.js keeps them up to date from there.
try {
  const d = document.documentElement;
  d.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  d.dataset.surface = localStorage.getItem('arcadia:surface') || 'chrome';
} catch {}
