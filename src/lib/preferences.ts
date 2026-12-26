/** the namespace of the visitor's keyflow preferences. other apps on legitminh.com share the same localStorage. */
export const storagePrefix = 'minh.website:';

/** paging keys stay the same on every screen. */
export const scrollKeys = { down: 'j', up: 'k' };

/** the first-run box size, and the range the layout supports, in pixels. */
export const boxSize = { initial: 48, least: 12, most: 192 };

/** preferences were saved without a namespace until december 2026. copy them once, before keyflow reads them. */
export function adoptOldPreferences(): void {
  if (typeof window === 'undefined') return;
  try {
    for (const key of ['theme_id', 'min_box', 'lockstep_scrolling', 'keypath_visible']) {
      const old = localStorage.getItem(key);
      if (old !== null && localStorage.getItem(storagePrefix + key) === null) localStorage.setItem(storagePrefix + key, old);
    }
  } catch { /* without storage there is nothing to copy. */ }
}
