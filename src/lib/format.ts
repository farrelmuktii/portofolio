const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escape text and mark [placeholders] so they stay visible until confirmed. */
export function tbd(text: string): string {
  return esc(text).replace(/\[[^\]\n]{1,400}\]/g, (m) => `<span class="tbd">${m}</span>`);
}

/** Prefix a site path with the configured base (GitHub Pages project path). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function formatDate(d: Date, opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short' }) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', ...opts }).format(d);
}
