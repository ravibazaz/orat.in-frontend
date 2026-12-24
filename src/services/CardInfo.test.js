import { localAxios } from "./Axios";
import { productCardInfo } from "./Product-service";

// Product cards ask for size/price data; calls in the same moment must become ONE request.
describe("productCardInfo batching", () => {
  let calls;
  let reply;
  beforeEach(() => {
    jest.useFakeTimers();
    calls = [];
    reply = (config) => {
      const ids = JSON.parse(config.data).ids;
      const data = {};
      ids.filter((id) => id !== "404").forEach((id) => { data[id] = { productvariants: [{ size: "S", price: 100, saleprice: 90 }] }; });
      return { data: { success: true, data } };
    };
    localAxios.defaults.adapter = (config) => {
      calls.push(config);
      const r = reply(config);
      return r instanceof Error ? Promise.reject(r) : Promise.resolve({ ...r, status: 200, statusText: "OK", headers: {}, config });
    };
  });
  afterEach(() => {
    delete localAxios.defaults.adapter;
    jest.useRealTimers();
  });

  test("many cards -> one request, each gets its own variants", async () => {
    const results = Promise.all(["11", "12", "13"].map((id) => productCardInfo(id)));
    jest.advanceTimersByTime(20);
    const [a, b, c] = await results;
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe("/product_card_prices");
    expect(JSON.parse(calls[0].data).ids).toEqual(["11", "12", "13"]);
    expect(a.productvariants[0]).toEqual({ size: "S", price: 100, saleprice: 90 });
    expect(b.productvariants).toHaveLength(1);
    expect(c.productvariants).toHaveLength(1);
  });

  test("results are remembered (rows showing the same products share them)", async () => {
    const first = productCardInfo("21");
    jest.advanceTimersByTime(20);
    await first;
    const again = await productCardInfo("21");
    expect(again.productvariants).toHaveLength(1);
    expect(calls).toHaveLength(1);
  });

  test("unknown product resolves to {} so the card falls back to product.price", async () => {
    const p = productCardInfo("404");
    jest.advanceTimersByTime(20);
    expect(await p).toEqual({});
  });

  test("a failed request rejects (component .catch runs) and is retried next time", async () => {
    reply = () => Object.assign(new Error("boom"), { response: { status: 500 } });
    const failed = productCardInfo("31");
    jest.advanceTimersByTime(20);
    await expect(failed).rejects.toThrow("boom");

    reply = (config) => ({ data: { success: true, data: { 31: { productvariants: [] } } } });
    const retry = productCardInfo("31");
    jest.advanceTimersByTime(20);
    await expect(retry).resolves.toEqual({ productvariants: [] });
    expect(calls).toHaveLength(2);
  });
});
