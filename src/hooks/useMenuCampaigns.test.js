import { act, renderHook } from "@testing-library/react";
import { menuList } from "../services/General-service";
import * as menuHook from "./useMenuCampaigns";

jest.mock("../services/General-service", () => ({ menuList: jest.fn() }));

const MENU = [
  { campaign: { id: 1, campaign_title: "NEW IN" } },
  { campaign: { id: 2, campaign_title: "SALE" } },
];
const ok = () => Promise.resolve({ success: true, campaigns: MENU });
const fail = (status = 500, headers = {}) => Promise.reject(Object.assign(new Error("HTTP " + status), { response: { status, headers } }));

// The hook keeps module-level state: reset it (re-reading localStorage) at the start of each test
const loadHook = () => {
  menuHook.__resetMenuForTests();
  return menuHook;
};
const flush = () => act(async () => { await Promise.resolve(); await Promise.resolve(); });

describe("useMenuCampaigns", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    localStorage.clear();
    menuList.mockReset();
  });
  afterEach(() => jest.useRealTimers());

  test("loads the menu and saves it for the next visit", async () => {
    menuList.mockImplementation(ok);
    const { default: useMenuCampaigns, MENU_CACHE_KEY } = loadHook();
    const { result } = renderHook(() => useMenuCampaigns());
    await flush();
    expect(result.current[0]).toEqual(MENU);
    expect(JSON.parse(localStorage.getItem(MENU_CACHE_KEY))).toEqual(MENU);
  });

  test("shows the saved menu immediately, even if the API is down", async () => {
    localStorage.setItem("orat_menu_cache_v1", JSON.stringify(MENU));
    menuList.mockImplementation(() => fail(500));
    const { default: useMenuCampaigns } = loadHook();
    const { result } = renderHook(() => useMenuCampaigns());
    expect(result.current[0]).toEqual(MENU); // before any request finished
    await flush();
    await act(async () => { jest.advanceTimersByTime(10000); });
    await flush();
    expect(result.current[0]).toEqual(MENU); // failures never empty it
  });

  test("retries after failures until the menu loads", async () => {
    menuList.mockImplementationOnce(() => fail(500)).mockImplementationOnce(() => fail(502)).mockImplementation(ok);
    const { default: useMenuCampaigns } = loadHook();
    const { result } = renderHook(() => useMenuCampaigns());
    await flush();
    expect(result.current[0]).toEqual([]);
    await act(async () => { jest.advanceTimersByTime(1000); }); await flush(); // retry 1 (after 1s)
    await act(async () => { jest.advanceTimersByTime(2000); }); await flush(); // retry 2 (after 2s)
    expect(menuList).toHaveBeenCalledTimes(3);
    expect(result.current[0]).toEqual(MENU);
  });

  test("respects Retry-After on 429", async () => {
    menuList.mockImplementationOnce(() => fail(429, { "retry-after": "5" })).mockImplementation(ok);
    const { default: useMenuCampaigns } = loadHook();
    const { result } = renderHook(() => useMenuCampaigns());
    await flush();
    await act(async () => { jest.advanceTimersByTime(4000); }); await flush();
    expect(menuList).toHaveBeenCalledTimes(1); // still waiting
    await act(async () => { jest.advanceTimersByTime(1000); }); await flush();
    expect(menuList).toHaveBeenCalledTimes(2);
    expect(result.current[0]).toEqual(MENU);
  });

  test("an empty or invalid response never replaces a good menu", async () => {
    localStorage.setItem("orat_menu_cache_v1", JSON.stringify(MENU));
    menuList.mockImplementation(() => Promise.resolve({ success: false, campaigns: [] }));
    const { default: useMenuCampaigns } = loadHook();
    const { result } = renderHook(() => useMenuCampaigns());
    await flush();
    await act(async () => { jest.advanceTimersByTime(10000); }); await flush();
    expect(result.current[0]).toEqual(MENU);
  });

  test("header and footer share one request", async () => {
    menuList.mockImplementation(ok);
    const { default: useMenuCampaigns } = loadHook();
    const header = renderHook(() => useMenuCampaigns());
    const footer = renderHook(() => useMenuCampaigns());
    await flush();
    expect(menuList).toHaveBeenCalledTimes(1);
    expect(header.result.current[0]).toEqual(MENU);
    expect(footer.result.current[0]).toEqual(MENU);
  });

  test("refresh does not re-fetch a fresh menu on every page change", async () => {
    menuList.mockImplementation(ok);
    const { default: useMenuCampaigns } = loadHook();
    const { result } = renderHook(() => useMenuCampaigns());
    await flush();
    await act(async () => { await result.current[1](); await result.current[1](); });
    expect(menuList).toHaveBeenCalledTimes(1);
  });
});
