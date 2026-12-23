import { useEffect, useState } from "react";

/**
 * `false` while the page is still the server-rendered HTML, `true` once the app
 * runs in the browser.
 *
 * The build writes one HTML file per route, so anything that starts hidden and
 * animates in on mount would leave the saved page blank for crawlers and for
 * anyone without JavaScript. Entrance animation therefore waits for this flag;
 * later navigations inside the app still animate the usual way.
 */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
