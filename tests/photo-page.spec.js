// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Single Photo Page", () => {
  test("loads successfully and returns 200", async ({ page }) => {
    const response = await page.goto("/albums/sample-album/sample-photo-1/");
    expect(response.status()).toBe(200);
  });

  test("has the correct page title format showing position and album name", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    // Template: "Photo 1 of 3 - Sample Album | Photoblog"
    await expect(page).toHaveTitle(/Photo 1 of 3 - Sample Album.*Photoblog/);
  });

  test("displays the photo image", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    await expect(image).toBeVisible();
  });

  test("photo image has alt text", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    const alt = await image.getAttribute("alt");
    expect(alt).toBeTruthy();
    expect(alt.length).toBeGreaterThan(0);
  });

  test("photo image has srcset for responsive images", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    const srcset = await image.getAttribute("srcset");
    expect(srcset).toBeTruthy();
    // Should contain multiple sizes: 400w, 800w, 1200w, 1600w
    expect(srcset).toContain("400w");
    expect(srcset).toContain("800w");
    expect(srcset).toContain("1200w");
    expect(srcset).toContain("1600w");
  });

  test("photo image has sizes attribute", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    const sizes = await image.getAttribute("sizes");
    expect(sizes).toBeTruthy();
  });

  test("photo image has lazy loading attribute", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    await expect(image).toHaveAttribute("loading", "lazy");
  });

  test("photo image has async decoding attribute", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    await expect(image).toHaveAttribute("decoding", "async");
  });

  test("photo image sources are WebP format only", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    const src = await image.getAttribute("src");
    expect(src).toMatch(/\.webp$/);

    const srcset = await image.getAttribute("srcset");
    // Every entry in srcset should be .webp
    const entries = srcset.split(",").map((s) => s.trim());
    for (const entry of entries) {
      expect(entry).toMatch(/\.webp\s/);
    }
  });
});

test.describe("Photo Page Back Navigation", () => {
  test("displays a back link to the parent album", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const backLink = page.locator('.photo-back-link');
    await expect(backLink).toBeVisible();
  });

  test("back link points to the parent album", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const backLink = page.locator('.photo-back-link');
    const href = await backLink.getAttribute("href");
    expect(href).toBe("/albums/sample-album/");
  });

  test("back link shows the album title", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const backLink = page.locator('.photo-back-link');
    await expect(backLink).toContainText("Sample Album");
  });

  test("photo counter shows current position (e.g., 1 / 3)", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const counter = page.locator(".photo-counter");
    await expect(counter).toBeVisible();
    await expect(counter).toHaveText("1 / 3");
  });

  test("photo counter updates for different photos", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-2/");
    const counter = page.locator(".photo-counter");
    await expect(counter).toHaveText("2 / 3");
  });
});

test.describe("Photo Page Navigation Controls", () => {
  test("photo navigation section exists with correct aria-label", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const nav = page.locator('.photo-nav[aria-label="Photo navigation"]');
    await expect(nav).toBeVisible();
  });

  test("first photo has disabled previous button and active next link", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");

    // Previous should be disabled (span, not a link)
    const prevDisabled = page.locator(".photo-nav-prev.photo-nav-disabled");
    await expect(prevDisabled).toBeVisible();

    // Next should be an active link
    const nextLink = page.locator('a.photo-nav-next[rel="next"]');
    await expect(nextLink).toBeVisible();
    const nextHref = await nextLink.getAttribute("href");
    expect(nextHref).toBe("/albums/sample-album/sample-photo-2/");
  });

  test("middle photo has both previous and next links", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-2/");

    const prevLink = page.locator('a.photo-nav-prev[rel="prev"]');
    await expect(prevLink).toBeVisible();
    const prevHref = await prevLink.getAttribute("href");
    expect(prevHref).toBe("/albums/sample-album/sample-photo-1/");

    const nextLink = page.locator('a.photo-nav-next[rel="next"]');
    await expect(nextLink).toBeVisible();
    const nextHref = await nextLink.getAttribute("href");
    expect(nextHref).toBe("/albums/sample-album/sample-photo-3/");
  });

  test("last photo has active previous link and disabled next button", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-3/");

    const prevLink = page.locator('a.photo-nav-prev[rel="prev"]');
    await expect(prevLink).toBeVisible();

    const nextDisabled = page.locator(".photo-nav-next.photo-nav-disabled");
    await expect(nextDisabled).toBeVisible();
  });

  test("'Back to album' link points to the parent album", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-2/");
    const albumLink = page.locator(".photo-nav-album");
    await expect(albumLink).toBeVisible();
    const href = await albumLink.getAttribute("href");
    expect(href).toBe("/albums/sample-album/");
  });

  test("keyboard navigation hint is displayed", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const hint = page.locator(".photo-nav-hint");
    await expect(hint).toBeVisible();

    // Should mention arrow keys and Escape
    const kbdElements = hint.locator("kbd");
    const count = await kbdElements.count();
    expect(count).toBeGreaterThanOrEqual(3); // left, right, Esc
  });

  test("navigation links have data-nav attributes for keyboard script", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-2/");

    const prevNav = page.locator('[data-nav="prev"]');
    await expect(prevNav).toBeVisible();

    const nextNav = page.locator('[data-nav="next"]');
    await expect(nextNav).toBeVisible();

    const albumNav = page.locator('[data-nav="album"]');
    await expect(albumNav).toBeVisible();
  });
});

test.describe("Photo Page EXIF Metadata", () => {
  // Note: The sample photos may or may not have EXIF data.
  // These tests verify the EXIF display structure exists when data is present.

  test("EXIF section is conditionally rendered (present or absent, no broken markup)", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    // The photo-page-footer should always exist
    const footer = page.locator(".photo-page-footer");
    await expect(footer).toBeVisible();

    // If EXIF is present, the exif div should be well-formed
    const exifSection = page.locator(".photo-page-exif");
    const exifCount = await exifSection.count();
    if (exifCount > 0) {
      const exifData = page.locator(".exif-data");
      await expect(exifData).toBeVisible();
    }
    // If not present, that is also acceptable for sample photos
  });

  test("if EXIF data exists, it displays recognized fields (camera, lens, aperture, shutter, ISO)", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const exifSection = page.locator(".photo-page-exif");
    const exifCount = await exifSection.count();

    if (exifCount > 0) {
      // Check for expected EXIF item classes
      const camera = page.locator(".exif-camera");
      const lens = page.locator(".exif-lens");
      const aperture = page.locator(".exif-aperture");
      const shutter = page.locator(".exif-shutter");
      const iso = page.locator(".exif-iso");

      // At least some of these should be present if EXIF section renders
      const itemCounts =
        (await camera.count()) +
        (await lens.count()) +
        (await aperture.count()) +
        (await shutter.count()) +
        (await iso.count());
      expect(itemCounts).toBeGreaterThan(0);
    }
  });
});
