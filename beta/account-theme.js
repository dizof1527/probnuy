(() => {
  const root = document.documentElement;
  function applyTheme() {
    let saved;
    try {
      saved = JSON.parse(window.bgauBetaStorage.getItem('bash_appearance_v1'));
    } catch {}
    const appearance = normalizeAppearance(saved);
    const {light, values} = schedulePalette(appearance);
    for (const [key, value] of Object.entries(values)) root.style.setProperty(key, value);
    root.dataset.accountColor = light ? 'light' : 'dark';
    root.dataset.motion = appearance.motion ? 'on' : 'off';
  }
  applyTheme();
  deviceTheme?.addEventListener('change', applyTheme);
  window.addEventListener('pageshow', applyTheme);
  window.addEventListener('storage', event => {
    if (event.key === null || event.key === 'bash_appearance_v1' || event.key === 'bgau-design-preview:bash_appearance_v1') applyTheme();
  });
})();
