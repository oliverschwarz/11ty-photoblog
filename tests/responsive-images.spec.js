// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Responsive Images", () => {
  test("home page gallery images have srcset attribute with multiple sizes", async ({ page }) => {
    await page.goto("/");
    const images = page.locator(".gallery img");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const srcset = await images.nth(i).getAttribute("srcset");
      expect(srcset).toBeTruthy();

      // Should contain at least 4 size entries (400w, 800w, 1200w, 1600w)
      const entries = srcset.split(",");
      expect(entries.length).toBeGreaterThanOrEqual(4);
    }
  });

  test("home page gallery images have sizes attribute", async ({ page }) => {
    await page.goto("/");
    const images = page.locator(".gallery img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const sizes = await images.nth(i).getAttribute("sizes");
      expect(sizes).toBeTruthy();
      expect(sizes.length).toBeGreaterThan(0);
    }
  });

  test("album page gallery images have srcset attribute", async ({ page }) => {
    await page.goto("/albums/sample-album/");
    const images = page.locator(".gallery img");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const srcset = await images.nth(i).getAttribute("srcset");
      expect(srcset).toBeTruthy();
    }
  });

  test("photo page image has srcset with 4 responsive widths", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    const srcset = await image.getAttribute("srcset");
    expect(srcset).toBeTruthy();

    // Verify all 4 configured widths are present
    expect(srcset).toContain("400w");
    expect(srcset).toContain("800w");
    expect(srcset).toContain("1200w");
    expect(srcset).toContain("1600w");
  });

  test("all generated images are in WebP format", async ({ page }) => {
    await page.goto("/");
    const images = page.locator(".gallery img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const src = await images.nth(i).getAttribute("src");
      expect(src).toMatch(/\.webp$/);

      const srcset = await images.nth(i).getAttribute("srcset");
      const entries = srcset.split(",").map((s) => s.trim());
      for (const entry of entries) {
        expect(entry).toMatch(/\.webp\s/);
      }
    }
  });

  test("images have width and height attributes to prevent layout shift", async ({ page }) => {
    await page.goto("/");
    const images = page.locator(".gallery img");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const width = await images.nth(i).getAttribute("width");
      const height = await images.nth(i).getAttribute("height");
      expect(width).toBeTruthy();
      expect(height).toBeTruthy();
      expect(parseInt(width)).toBeGreaterThan(0);
      expect(parseInt(height)).toBeGreaterThan(0);
    }
  });

  test("images use lazy loading", async ({ page }) => {
    await page.goto("/");
    const images = page.locator(".gallery img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const loading = await images.nth(i).getAttribute("loading");
      expect(loading).toBe("lazy");
    }
  });

  test("images use async decoding", async ({ page }) => {
    await page.goto("/");
    const images = page.locator(".gallery img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const decoding = await images.nth(i).getAttribute("decoding");
      expect(decoding).toBe("async");
    }
  });

  test("image src URLs point to the /img/ directory", async ({ page }) => {
    await page.goto("/");
    const images = page.locator(".gallery img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const src = await images.nth(i).getAttribute("src");
      expect(src).toMatch(/^\/img\//);
    }
  });
});
