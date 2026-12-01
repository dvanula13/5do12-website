(() => {
  const start = Date.parse('2026-12-01T00:00:00+01:00');
  const end = Date.parse('2027-01-07T00:00:00+01:00');
  const day = 24 * 60 * 60 * 1000;
  let timer;

  function updateTheme() {
    window.clearTimeout(timer);
    const now = Date.now();
    document.documentElement.classList.toggle('winter-theme', now >= start && now < end);
    if (now < end) {
      const next = now < start ? start : end;
      timer = window.setTimeout(updateTheme, Math.min(next - now, day));
    }
  }

  updateTheme();
  window.addEventListener('pageshow', updateTheme);
  document.addEventListener('visibilitychange', updateTheme);
})();
