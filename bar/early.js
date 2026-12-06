// Paints the full-tab command bar in the last space's colour before anything else
// loads, so a new tab never flashes white.
try {
  if (window.top === window) {
    const paint = localStorage.getItem('arcadia:paint');
    if (paint) document.documentElement.style.background = paint;
  }
} catch {}
