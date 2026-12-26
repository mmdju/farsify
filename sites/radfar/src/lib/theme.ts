/** Theme handling: dark (default) / light, persisted for the current browser. */

export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'radfar-theme';

/** Browser UI colour for <meta name="theme-color"> — matches --bg of each theme. */
export const THEME_COLORS: Record<Theme, string> = {
  dark: '#16141d',
  light: '#fbfafc',
};

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function syncThemeColor(theme: Theme): void {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

/** Applies the theme synchronously to <html> and remembers it for later visits. */
export function commitTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  syncThemeColor(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage may be unavailable in private mode — the theme still applies for this page */
  }
}

export function supportsViewTransition(): boolean {
  return typeof (document as Document & { startViewTransition?: unknown }).startViewTransition === 'function';
}
