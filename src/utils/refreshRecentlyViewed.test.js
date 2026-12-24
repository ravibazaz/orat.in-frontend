import reducer, { refreshRecentlyViewed } from "../Redux/features/Product/ProductSlice";

describe("Recently viewed is refreshed from the API", () => {
  const saved = [
    { id: 5, product_title: "Old name", product_thumbail: "http://localhost:8000/public/uploads/a.jpg", price: 9000 },
    { id: 7, product_title: "Gone", product_thumbail: "http://localhost:8000/public/uploads/b.jpg" },
    { id: 9, product_title: "Kept order", product_thumbail: "http://localhost:8000/public/uploads/c.jpg" },
  ];

  test("updates images/prices, drops products the API no longer returns, keeps the order", () => {
    const state = reducer({ ...reducer(undefined, { type: "init" }), recentlyViewed: saved },
      refreshRecentlyViewed([
        { id: 9, product_thumbail: "https://s3.ap-south-1.amazonaws.com/archive.orat.in/optimized/uploads/c.jpg.webp" },
        { id: 5, product_title: "New name", product_thumbail: "https://s3.ap-south-1.amazonaws.com/archive.orat.in/optimized/uploads/a.jpg.webp", price: 8500 },
      ]));
    expect(state.recentlyViewed.map((p) => p.id)).toEqual([5, 9]);
    expect(state.recentlyViewed[0].product_title).toBe("New name");
    expect(state.recentlyViewed[0].price).toBe(8500);
    expect(state.recentlyViewed[0].product_thumbail).toMatch(/^https:\/\/s3\./);
    expect(state.recentlyViewed[1].product_title).toBe("Kept order"); // fields the API didn't send stay
  });

  test("a failed request leaves the saved list alone", () => {
    const start = { ...reducer(undefined, { type: "init" }), recentlyViewed: saved };
    expect(reducer(start, refreshRecentlyViewed(undefined)).recentlyViewed).toHaveLength(3);
  });
});
