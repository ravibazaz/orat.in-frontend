/*
 * Product page URLs: /products/{product_slug}  (e.g. /products/zahira, /products/swara-2).
 * Old links /products/productdetails/{id} still work and redirect to the slug URL.
 */

/** URL of a product page. `item` is any product object from the API; `id` is used if it has no slug. */
export const productUrl = (item, id) => {
  // Gift cards (in cart / wishlist / orders) have their own page
  if (item && item.gift_id) return `/giftdetails/${item.gift_id}`;
  const slug = item && item.product_slug;
  if (slug) return `/products/${encodeURIComponent(slug)}`;
  const productId = id ?? (item && (item.product_id ?? item.id));
  return `/products/productdetails/${productId}`;
};

/** True for a product page path (new slug URL or old id URL) - not the /products listing page. */
export const isProductPagePath = (pathname = "") =>
  pathname.startsWith("/products/productdetails/") || /^\/products\/[^/]+\/?$/.test(pathname);
