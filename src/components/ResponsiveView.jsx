import React, { useEffect, useState } from "react";
import { isMobile } from "react-device-detect";

/*
 * Width-aware replacements for react-device-detect's <MobileView> / <BrowserView>.
 *
 * react-device-detect decides only by the browser's user agent, so a desktop browser made
 * narrow (resized window, or DevTools "Responsive" mode) rendered the desktop header at
 * phone width: the menu bar is hidden by CSS below 768px and no hamburger appeared.
 * Here the phone layout is used for real phones/tablets (as before) AND for any window
 * 767px wide or less - the same breakpoint the mobile CSS uses.
 */
export const MOBILE_MAX_WIDTH = 767;

const computeMobileLayout = () =>
  isMobile || (typeof window !== "undefined" && window.innerWidth <= MOBILE_MAX_WIDTH);

export function useMobileLayout() {
  const [mobileLayout, setMobileLayout] = useState(computeMobileLayout);

  useEffect(() => {
    const update = () => setMobileLayout(computeMobileLayout());
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    update();
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return mobileLayout;
}

// Same markup as react-device-detect: a <div> receiving all other props (or a fragment), so existing CSS keeps working.
export function MobileView({ children, renderWithFragment, ...props }) {
  const mobileLayout = useMobileLayout();
  if (!mobileLayout) return null;
  return renderWithFragment ? <>{children}</> : <div {...props}>{children}</div>;
}

export function BrowserView({ children, renderWithFragment, ...props }) {
  const mobileLayout = useMobileLayout();
  if (mobileLayout) return null;
  return renderWithFragment ? <>{children}</> : <div {...props}>{children}</div>;
}
