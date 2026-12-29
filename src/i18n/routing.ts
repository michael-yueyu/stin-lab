import { withBase } from '@utils/base';

export const languages = ['zh', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'zh';

export type NavKey = 'home' | 'publications' | 'projects' | 'products' | 'patents' | 'awards';

export const navItems: Array<{ key: NavKey; href: string }> = [
  { key: 'home', href: '/' },
  { key: 'publications', href: '/publications/' },
  { key: 'projects', href: '/projects/' },
  { key: 'products', href: '/products/' },
  { key: 'patents', href: '/patents/' },
  { key: 'awards', href: '/awards/' },
];

/**
 * Split a deployed pathname into its language and language-neutral page path.
 * Chinese pages live at the site root; English pages live under `/en/`.
 */
export function getRouteInfo(pathname: string, base: string): { lang: Lang; path: string } {
  let path = pathname || '/';
  if (base) {
    if (path === base) path = '/';
    else if (path.startsWith(`${base}/`)) path = path.slice(base.length);
  }

  if (path === '/en' || path === '/en/') return { lang: 'en', path: '/' };
  if (path.startsWith('/en/')) return { lang: 'en', path: path.slice(3) };
  return { lang: 'zh', path: path.startsWith('/') ? path : `/${path}` };
}

export function localizePath(lang: Lang, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return normalized === '/' ? '/en/' : `/en${normalized}`;
  return normalized;
}

/** 404 pages are not part of the bilingual page set; language switches go home. */
export function isNotFoundPath(pathname: string, base: string): boolean {
  const { path } = getRouteInfo(pathname, base);
  return path === '/404/' || path === '/404';
}

export function localizedHref(lang: Lang, path: string): string {
  return withBase(localizePath(lang, path));
}

export function localizedHashHref(lang: Lang, path: string, hash: string): string {
  return `${localizedHref(lang, path)}#${hash}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'zh' ? 'en' : 'zh';
}
