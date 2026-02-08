// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Albums Listing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/albums/");
  });

  test("loads successfully and returns 200", async ({ page }) => {
    const response = await page.goto("/albums/");
    expect(response.status()).toBe(200);
  });

  test("has the correct page title", async ({ page }) => {
    await expect(page).toHaveTitle(/Albums.*Photoblog/);
  });

  test("displays an h1 heading that says Albums", async ({ page }) => {
    const heading = page.locator("main h1");
    await expect(heading).toHaveText("Albums");
  });

  test("shows the album count text", async ({ page }) => {
    // Should show "Browse 1 album" or similar
    const countText = page.locator(".text-muted.mb-lg");
    await expect(countText).toBeVisible();
    await expect(countText).toContainText(/album/i);
  });

  test("displays album cards in a grid", async ({ page }) => {
    const grid = page.locator(".albums-grid");
    await expect(grid).toBeVisible();

    const cards = grid.locator(".album-card");
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test("album card contains title, description, and metadata", async ({ page }) => {
    const card = page.locator(".album-card").first();

    const title = card.locator(".album-card-title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText("Sample Album");

    const description = card.locator(".album-card-description");
    await expect(description).toBeVisible();

    const photoCount = card.locator(".album-card-count");
    await expect(photoCount).toBeVisible();
    await expect(photoCount).toContainText("3 photos");

    const date = card.locator(".album-card-date");
    await expect(date).toBeVisible();
  });

  test("album card links to the correct album page", async ({ page }) => {
    const link = page.locator(".album-card-link").first();
    const href = await link.getAttribute("href");
    expect(href).toBe("/albums/sample-album/");
  });

  test("clicking an album card navigates to the album page", async ({ page }) => {
    await page.locator(".album-card-link").first().click();
    await expect(page).toHaveURL("/albums/sample-album/");
  });
});

test.describe("Individual Album Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/albums/sample-album/");
  });

  test("loads successfully and returns 200", async ({ page }) => {
    const response = await page.goto("/albums/sample-album/");
    expect(response.status()).toBe(200);
  });

  test("has the album title in the page title", async ({ page }) => {
    await expect(page).toHaveTitle(/Sample Album.*Photoblog/);
  });

  test("displays the album title as h1", async ({ page }) => {
    const title = page.locator(".album-title");
    await expect(title).toBeVisible();
    await expect(title).toHaveText("Sample Album");
  });

  test("displays the album description", async ({ page }) => {
    const desc = page.locator(".album-description");
    await expect(desc).toBeVisible();
  });

  test("shows album metadata with photo count", async ({ page }) => {
    const photoCount = page.locator(".album-photo-count");
    await expect(photoCount).toBeVisible();
    await expect(photoCount).toContainText("3 photos");
  });

  test("shows album date in metadata", async ({ page }) => {
    const date = page.locator(".album-date");
    await expect(date).toBeVisible();
    await expect(date).toHaveText("2024-01-01");
  });

  test("displays a gallery grid with photo thumbnails", async ({ page }) => {
    const gallery = page.locator(".gallery");
    await expect(gallery).toBeVisible();

    const items = gallery.locator(".gallery-item");
    await expect(items).toHaveCount(3);
  });

  test("gallery items link to individual photo pages", async ({ page }) => {
    const items = page.locator(".gallery-item");
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const href = await items.nth(i).getAttribute("href");
      expect(href).toMatch(/^\/albums\/sample-album\/sample-photo-\d\/$/);
    }
  });

  test("gallery images all have alt text", async ({ page }) => {
    const images = page.locator(".gallery img");
    const count = await images.count();
    expect(count).toBe(3);

    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt).toBeTruthy();
    }
  });

  test("has a back link to the albums listing page", async ({ page }) => {
    const backLink = page.locator(".back-link");
    await expect(backLink).toBeVisible();
    const href = await backLink.getAttribute("href");
    expect(href).toBe("/albums/");
  });
});
