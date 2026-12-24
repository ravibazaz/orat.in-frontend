import { productUrl, isProductPagePath } from "./productUrl";

describe("product page URLs", () => {
  test("uses the slug when the product has one", () => {
    expect(productUrl({ id: 193, product_slug: "zahira" }, 193)).toBe("/products/zahira");
    expect(productUrl({ id: 112, product_slug: "swara-3" })).toBe("/products/swara-3");
  });

  test("falls back to the old id URL (which redirects) when there is no slug", () => {
    expect(productUrl({ id: 5 }, 5)).toBe("/products/productdetails/5");
    expect(productUrl({ product_id: 7, id: 99 }, 7)).toBe("/products/productdetails/7");
    expect(productUrl(null, 9)).toBe("/products/productdetails/9");
  });

  test("gift cards link to their gift page, products with gift_id null to the product", () => {
    expect(productUrl({ id: 3, gift_id: 3, product_slug: null }, 3)).toBe("/giftdetails/3");
    expect(productUrl({ id: 193, gift_id: null, product_slug: "zahira" }, 193)).toBe("/products/zahira");
  });

  test("slugs are URL-safe", () => {
    expect(productUrl({ product_slug: "a b/c" })).toBe("/products/a%20b%2Fc");
  });

  test("recognises product pages, not the /products listing", () => {
    expect(isProductPagePath("/products/zahira")).toBe(true);
    expect(isProductPagePath("/products/zahira/")).toBe(true);
    expect(isProductPagePath("/products/productdetails/193")).toBe(true);
    expect(isProductPagePath("/products")).toBe(false);
    expect(isProductPagePath("/products/")).toBe(false);
    expect(isProductPagePath("/category")).toBe(false);
  });
});
