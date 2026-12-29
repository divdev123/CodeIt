// Runs before the page draws. Marks the page light or dark: the learner's choice first, then the device.
{
  const root = document.documentElement;
  let m = '';
  try { m = localStorage.getItem('codeit-theme') || ''; } catch {}
  if (m !== 'light' && m !== 'dark') m = root.getAttribute('data-theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-mode', m === 'dark' ? 'dark' : 'light');
}
