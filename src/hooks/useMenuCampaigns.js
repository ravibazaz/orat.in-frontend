import { useCallback, useEffect, useState } from "react";
import { menuList } from "../services/General-service";

/*
 * Shared shop menu (campaigns) for the header, the phone "Explore" panel, etc.
 *
 * Why: the menu used to be fetched separately by each component, once, with no retry.
 * When that single request was slow or failed (busy server, flaky mobile network,
 * 429 rate limit) the menu stayed empty until the page was reloaded.
 *
 * Now:
 *  - the last good menu is saved in localStorage and shown immediately on the next visit;
 *  - one request is shared by all components (no duplicate calls);
 *  - failed requests are retried (Retry-After respected, otherwise 1s, 2s, 4s);
 *  - an empty/invalid response never replaces a good menu;
 *  - if loading failed while offline, it retries when the connection comes back.
 */
export const MENU_CACHE_KEY = "orat_menu_cache_v1";
const MAX_ATTEMPTS = 4;
const MENU_PARAMS = {
  // Request more random products (up to 12) for the hover panel
  random_products_limit: 12,
  random_product_limit: 12,
  random_limit: 12,
  products_limit: 12,
  limit: 12,
};

export const isValidMenu = (list) =>
  Array.isArray(list) && list.length > 0 && list.every((item) => item && item.campaign && item.campaign.id != null);

const readCache = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(MENU_CACHE_KEY));
    return isValidMenu(cached) ? cached : [];
  } catch (e) {
    return [];
  }
};

const REFRESH_AFTER_MS = 5 * 60 * 1000; // re-check the menu at most every 5 minutes while browsing

let currentMenu = readCache();
let inflight = null;
let retryTimer = null;
let fetchedThisPageLoad = false;
let lastSuccessAt = 0;
const listeners = new Set();

const publish = (list) => {
  currentMenu = list;
  lastSuccessAt = Date.now();
  try {
    localStorage.setItem(MENU_CACHE_KEY, JSON.stringify(list));
  } catch (e) {
    // storage full or blocked - the menu still works from memory
  }
  listeners.forEach((listener) => listener(list));
};

export function fetchMenu(attempt = 1) {
  if (inflight) return inflight;
  if (retryTimer) {
    window.clearTimeout(retryTimer);
    retryTimer = null;
  }
  inflight = menuList(MENU_PARAMS)
    .then((data) => {
      if (!isValidMenu(data?.campaigns)) {
        throw new Error("Menu API returned no campaigns");
      }
      publish(data.campaigns);
    })
    .catch((error) => {
      if (attempt >= MAX_ATTEMPTS) {
        console.error("Error fetching menu list (giving up after retries):", error);
        return;
      }
      const retryAfter = Number(error?.response?.headers?.["retry-after"]);
      const delayMs = retryAfter > 0 ? Math.min(retryAfter, 30) * 1000 : 1000 * 2 ** (attempt - 1);
      retryTimer = window.setTimeout(() => {
        retryTimer = null;
        fetchMenu(attempt + 1);
      }, delayMs);
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    if (!isValidMenu(currentMenu)) fetchMenu();
  });
}

/** Returns [menu, refresh]. The menu is never replaced by an empty/failed response. */
export default function useMenuCampaigns() {
  const [menu, setMenu] = useState(currentMenu);

  useEffect(() => {
    listeners.add(setMenu);
    if (!fetchedThisPageLoad) {
      fetchedThisPageLoad = true;
      fetchMenu();
    } else {
      setMenu(currentMenu);
    }
    return () => {
      listeners.delete(setMenu);
    };
  }, []);

  // Refresh only when needed (menu missing, or older than 5 minutes) - not on every page change
  const refresh = useCallback(() => {
    if (!isValidMenu(currentMenu) || Date.now() - lastSuccessAt > REFRESH_AFTER_MS) {
      return fetchMenu();
    }
    return Promise.resolve();
  }, []);
  return [menu, refresh];
}

// For tests only
export const __resetMenuForTests = () => {
  currentMenu = readCache();
  inflight = null;
  if (retryTimer) window.clearTimeout(retryTimer);
  retryTimer = null;
  fetchedThisPageLoad = false;
  lastSuccessAt = 0;
  listeners.clear();
};
