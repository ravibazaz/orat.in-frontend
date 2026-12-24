import { privateAxios } from "./Axios";
import { createPaymentOrder, placeorder } from "./Product-service";

// Checkout must go through privateAxios (sends the login token) and must not send prices or user objects.
describe("checkout API calls", () => {
  let calls;
  beforeEach(() => {
    calls = [];
    localStorage.setItem("user", JSON.stringify({ data: { token: "tok", user: { id: 1 } } }));
    privateAxios.defaults.adapter = (config) => {
      calls.push(config);
      return Promise.resolve({ data: { success: true }, status: 200, statusText: "OK", headers: {}, config });
    };
  });
  afterEach(() => {
    delete privateAxios.defaults.adapter;
    localStorage.clear();
  });

  test("createPaymentOrder asks the server for the amount", async () => {
    await createPaymentOrder();
    expect(calls[0].url).toBe("/create_payment_order");
    expect(calls[0].headers.Authorization).toBe("Bearer tok");
    expect(JSON.parse(calls[0].data)).toEqual({});
  });

  test("placeorder sends the Razorpay proof with the token", async () => {
    await placeorder({ razorpay_payment_id: "pay_1", razorpay_order_id: "order_1", razorpay_signature: "sig", user_address_id: 5 });
    expect(calls[0].url).toBe("/place_order");
    expect(calls[0].headers.Authorization).toBe("Bearer tok");
    const body = JSON.parse(calls[0].data);
    expect(body).toMatchObject({ razorpay_payment_id: "pay_1", razorpay_order_id: "order_1", razorpay_signature: "sig" });
    expect(body).not.toHaveProperty("payment_id");
    expect(body).not.toHaveProperty("cartDetails");
    expect(body).not.toHaveProperty("user");
  });
});
