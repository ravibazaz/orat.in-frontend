import { localAxios } from "../services/Axios";

/*
 * Alt text from admin → Media Library, applied to every <img> on the site that shows that file
 * (product photos, banners, categories, blogs, …) – including images added later by React.
 * Admin alt replaces the placeholder alts in the code ("logo", "", file names).
 */

/** "https://…/public/uploads/ab%20c_1.JPG?x=1" → "ab c_1.jpg" */
export function fileNameFromSrc(src) {
  if (!src) return "";
  const clean = String(src).split(/[?#]/)[0];
  const last = clean.substring(clean.lastIndexOf("/") + 1);
  let name;
  try {
    name = decodeURIComponent(last).toLowerCase();
  } catch (e) {
    name = last.toLowerCase();
  }
  // optimized copy on S3: ".../optimized/uploads/x.jpg.webp" is the image "x.jpg"
  return name.replace(/\.(jpe?g|png|webp)\.webp$/, ".$1");
}

export function applyAlt(img, altByFile) {
  const alt = altByFile[fileNameFromSrc(img.getAttribute("src"))];
  if (alt && img.getAttribute("alt") !== alt) img.setAttribute("alt", alt);
}

let started = false;

export function startMediaAlt() {
  if (started || typeof window === "undefined" || !window.MutationObserver) return;
  started = true;
  localAxios
    .get("media-alts")
    .then((res) => {
      const altByFile = res?.data?.data || {};
      if (!Object.keys(altByFile).length) return;
      document.querySelectorAll("img[src]").forEach((img) => applyAlt(img, altByFile));
      new MutationObserver((records) => {
        records.forEach((r) => {
          if (r.type === "attributes") {
            applyAlt(r.target, altByFile);
            return;
          }
          r.addedNodes.forEach((n) => {
            if (n.nodeType !== 1) return;
            if (n.tagName === "IMG") applyAlt(n, altByFile);
            else if (n.querySelectorAll) n.querySelectorAll("img[src]").forEach((img) => applyAlt(img, altByFile));
          });
        });
      }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    })
    .catch(() => {});
}
