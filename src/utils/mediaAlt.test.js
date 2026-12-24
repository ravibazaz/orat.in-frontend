import { fileNameFromSrc, applyAlt } from "./mediaAlt";

describe("media alt from admin", () => {
  test("file name from an image URL", () => {
    expect(fileNameFromSrc("https://admin.orat.in/public/uploads/68a9c99d17403_ORAT31639.JPG")).toBe("68a9c99d17403_orat31639.jpg");
    expect(fileNameFromSrc("http://localhost:8000/public/upload/banner/a%20b.webp?v=2#x")).toBe("a b.webp");
    expect(fileNameFromSrc("")).toBe("");
    expect(fileNameFromSrc("https://s3.ap-south-1.amazonaws.com/archive.orat.in/optimized/uploads/ORAT1.JPG.webp")).toBe("orat1.jpg");
  });

  test("applies admin alt, leaves other images alone", () => {
    const img = document.createElement("img");
    img.setAttribute("src", "http://x/public/uploads/ORAT1.jpg");
    img.setAttribute("alt", "logo");
    const other = document.createElement("img");
    other.setAttribute("src", "http://x/public/uploads/other.jpg");
    other.setAttribute("alt", "logo");
    const map = { "orat1.jpg": "Red silk kurta set, front" };
    applyAlt(img, map);
    applyAlt(other, map);
    expect(img.getAttribute("alt")).toBe("Red silk kurta set, front");
    expect(other.getAttribute("alt")).toBe("logo");
  });
});
