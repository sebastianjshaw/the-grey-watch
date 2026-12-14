// Every internal link goes through here so the GitHub Pages base path is kept.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/') {
  const p = String(path).replace(/^\/+/, '');
  const needsSlash = p !== '' && !p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p) && !p.includes('#');
  return `${base}/${p}${needsSlash ? '/' : ''}`;
}
