// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("header navigation exists with correct aria-label", async ({ page }) => {
    const nav = page.locator('nav.site-nav[aria-label="Main navigation"]');
    await expect(nav).toBeVisible();
  });

  test("navigation contains Home link", async ({ page }) => {
    const homeLink = page.locator('.nav-links a[href="/"]');
    await expect(homeLink).toBeVisible();
    await expect(homeLink).toHaveText("Home");
  });

  test("navigation contains Albums link", async ({ page }) => {
    const albumsLink = page.locator('.nav-links a[href="/albums/"]');
    await expect(albumsLink).toBeVisible();
    await expect(albumsLink).toHaveText("Albums");
  });

  test("navigation contains About link", async ({ page }) => {
    const aboutLink = page.locator('.nav-links a[href="/about/"]');
    await expect(aboutLink).toBeVisible();
    await expect(aboutLink).toHaveText("About");
  });

  test("Home link has aria-current=page when on home page", async ({ page }) => {
    const homeLink = page.locator('.nav-links a[href="/"]');
    await expect(homeLink).toHaveAttribute("aria-current", "page");
  });

  test("About link has aria-current=page when on about page", async ({ page }) => {
    await page.goto("/about/");
    const aboutLink = page.locator('.nav-links a[href="/about/"]');
    await expect(aboutLink).toHaveAttribute("aria-current", "page");
  });

  test("Albums link has aria-current=page when on albums page", async ({ page }) => {
    await page.goto("/albums/");
    const albumsLink = page.locator('.nav-links a[href="/albums/"]');
    await expect(albumsLink).toHaveAttribute("aria-current", "page");
  });

  test("clicking Home link navigates to home page", async ({ page }) => {
    await page.goto("/about/");
    await page.locator('.nav-links a[href="/"]').click();
    await expect(page).toHaveURL("/");
  });

  test("clicking Albums link navigates to albums page", async ({ page }) => {
    await page.locator('.nav-links a[href="/albums/"]').click();
    await expect(page).toHaveURL("/albums/");
  });

  test("clicking About link navigates to about page", async ({ page }) => {
    await page.locator('.nav-links a[href="/about/"]').click();
    await expect(page).toHaveURL("/about/");
  });

  test("footer contains RSS link", async ({ page }) => {
    const rssLink = page.locator('.footer-rss[href="/feed.xml"]');
    await expect(rssLink).toBeVisible();
    await expect(rssLink).toHaveText("RSS");
  });

  test("footer RSS link has accessible label", async ({ page }) => {
    const rssLink = page.locator(".footer-rss");
    await expect(rssLink).toHaveAttribute("aria-label", "RSS Feed");
  });

  test("site title in header links to home page", async ({ page }) => {
    await page.goto("/about/");
    const titleLink = page.locator(".site-title a");
    await expect(titleLink).toHaveAttribute("href", "/");
    await titleLink.click();
    await expect(page).toHaveURL("/");
  });

  test("theme toggle button exists in navigation", async ({ page }) => {
    const toggle = page.locator("#theme-toggle");
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-label", /dark mode/i);
  });
});
