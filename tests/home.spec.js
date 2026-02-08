// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads successfully and returns 200", async ({ page }) => {
    const response = await page.goto("/");
    expect(response.status()).toBe(200);
  });

  test("has the correct page title from site config", async ({ page }) => {
    // site.json title is "Photoblog", template sets "Home | Photoblog"
    await expect(page).toHaveTitle(/Photoblog/);
  });

  test("contains the site title text in the header", async ({ page }) => {
    const siteTitle = page.locator(".site-title");
    await expect(siteTitle).toBeVisible();
    await expect(siteTitle).toHaveText("Photoblog");
  });

  test("displays the default album title on the home page", async ({ page }) => {
    // site.json defaultAlbum is "sample-album", album title is "Sample Album"
    const albumTitle = page.locator(".home-album-title");
    await expect(albumTitle).toBeVisible();
    await expect(albumTitle).toHaveText("Sample Album");
  });

  test("displays the default album description", async ({ page }) => {
    const description = page.locator(".home-album-description");
    await expect(description).toBeVisible();
    await expect(description).toContainText("sample album");
  });

  test("shows a gallery grid with photo thumbnails", async ({ page }) => {
    const gallery = page.locator(".gallery");
    await expect(gallery).toBeVisible();

    // The sample-album has 3 photos
    const galleryItems = gallery.locator(".gallery-item");
    await expect(galleryItems).toHaveCount(3);
  });

  test("gallery items are clickable links to individual photo pages", async ({ page }) => {
    const firstItem = page.locator(".gallery-item").first();
    const href = await firstItem.getAttribute("href");
    expect(href).toMatch(/^\/albums\/sample-album\/sample-photo-\d\/$/);
  });

  test("gallery images have alt text for accessibility", async ({ page }) => {
    const images = page.locator(".gallery img");
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt).toBeTruthy();
      expect(alt.length).toBeGreaterThan(0);
    }
  });

  test("has a 'View full album' link pointing to the album page", async ({ page }) => {
    const viewLink = page.locator(".view-album-link");
    await expect(viewLink).toBeVisible();
    const href = await viewLink.getAttribute("href");
    expect(href).toBe("/albums/sample-album/");
  });
});
