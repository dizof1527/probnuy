
document.addEventListener('click', async event => {
  const button = event.target.closest('[data-demo-user]');
  if (!button) return;
  const mode = button.dataset.demoUser;
  button.disabled = true;
  try {
    const {error} = await window.bgauCloud.client.auth.signInWithPassword({
      email: mode === 'admin' ? 'admin@example.invalid' : 'student@example.invalid',
      password: 'Local-preview-only'
    });
    if (error) throw error;
    if (mode === 'schedule') location.assign('./');
    else location.assign('./account.html');
  } catch (error) {
    button.disabled = false;
    alert('Не удалось открыть демо: ' + error.message);
  }
});
