import { products_list } from "../services/Product-service";
import { refreshRecentlyViewed } from "../Redux/features/Product/ProductSlice";

/*
 * "Recently viewed" (home page + /category?view=recently) shows product snapshots saved in this browser
 * when each product was opened – with the image addresses of that time (e.g. the server before the move
 * to S3) and old prices. Once per page load, fetch those products again and update the saved list.
 * On any error the saved list is left as it is.
 */
export async function refreshRecentlyViewedFromApi(store) {
  const saved = store.getState()?.products?.recentlyViewed || [];
  const ids = saved.map((p) => p && p.id).filter(Boolean).slice(0, 60);
  if (!ids.length) return;
  try {
    const data = await products_list({ ids: ids.join("-") });
    if (Array.isArray(data?.products)) store.dispatch(refreshRecentlyViewed(data.products));
  } catch (e) {
    // offline / API down: keep showing what was saved
  }
}
