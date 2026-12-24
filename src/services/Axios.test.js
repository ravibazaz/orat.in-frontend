import { privateAxios, localAxios } from "./Axios";
import { getToken } from "../auth/auth";

// Login response as stored by the loginUser thunk (localStorage "user").
const storeLogin = (token) =>
  localStorage.setItem("user", JSON.stringify({ success: true, data: { token, user: { id: 7 } } }));

// Fake network layer: records the request and answers with the given status.
const respondWith = (status) => (config) =>
  status < 400
    ? Promise.resolve({ data: { ok: true }, status, statusText: "OK", headers: {}, config })
    : Promise.reject(Object.assign(new Error(`HTTP ${status}`), { config, response: { status, data: {} } }));

describe("login token handling", () => {
  const originalLocation = window.location;

  beforeEach(() => {
    localStorage.clear();
    delete window.location;
    window.location = { assign: jest.fn() };
  });
  afterAll(() => {
    window.location = originalLocation;
  });

  test("getToken reads the token saved at login", () => {
    expect(getToken()).toBeNull();
    storeLogin("abc123");
    expect(getToken()).toBe("abc123");
  });

  test("getToken survives corrupted storage", () => {
    localStorage.setItem("user", "{not json");
    expect(getToken()).toBeNull();
  });

  test("privateAxios sends the bearer token", async () => {
    storeLogin("abc123");
    let sent;
    await privateAxios.post("order_history", {}, { adapter: (config) => { sent = config; return respondWith(200)(config); } });
    expect(sent.headers.Authorization).toBe("Bearer abc123");
  });

  test("localAxios never sends the token", async () => {
    storeLogin("abc123");
    let sent;
    await localAxios.get("banner_list", { adapter: (config) => { sent = config; return respondWith(200)(config); } });
    expect(sent.headers.Authorization).toBeUndefined();
  });

  test("a 401 clears the stored login and sends the user home", async () => {
    storeLogin("expired");
    localStorage.setItem("cartItems", "[]");
    await expect(privateAxios.post("order_history", {}, { adapter: respondWith(401) })).rejects.toThrow();
    expect(localStorage.getItem("user")).toBeNull();
    expect(localStorage.getItem("cartItems")).toBeNull();
    expect(window.location.assign).toHaveBeenCalledWith("/?session=expired");
  });

  test("other errors keep the user logged in", async () => {
    storeLogin("abc123");
    await expect(privateAxios.post("place_order", {}, { adapter: respondWith(422) })).rejects.toThrow();
    expect(getToken()).toBe("abc123");
    expect(window.location.assign).not.toHaveBeenCalled();
  });
});
