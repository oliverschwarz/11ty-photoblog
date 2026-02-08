// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Accessibility - Semantic HTML Landmarks", () => {
  test("home page has header landmark", async ({ page }) => {
    await page.goto("/");
    const header = page.locator("header.site-header");
    await expect(header).toBeVisible();
  });

  test("home page has main landmark", async ({ page }) => {
    await page.goto("/");
    const main = page.locator("main.site-main");
    await expect(main).toBeVisible();
  });

  test("home page has footer landmark", async ({ page }) => {
    await page.goto("/");
    const footer = page.locator("footer.site-footer");
    await expect(footer).toBeVisible();
  });

  test("home page has nav landmark with aria-label", async ({ page }) => {
    await page.goto("/");
    const nav = page.locator("nav.site-nav");
    await expect(nav).toBeVisible();
    await expect(nav).toHaveAttribute("aria-label", "Main navigation");
  });

  test("about page has all semantic landmarks", async ({ page }) => {
    await page.goto("/about/");
    await expect(page.locator("header.site-header")).toBeVisible();
    await expect(page.locator("main.site-main")).toBeVisible();
    await expect(page.locator("footer.site-footer")).toBeVisible();
    await expect(page.locator("nav.site-nav")).toBeVisible();
  });

  test("album page has all semantic landmarks", async ({ page }) => {
    await page.goto("/albums/sample-album/");
    await expect(page.locator("header.site-header")).toBeVisible();
    await expect(page.locator("main.site-main")).toBeVisible();
    await expect(page.locator("footer.site-footer")).toBeVisible();
    await expect(page.locator("nav.site-nav")).toBeVisible();
  });

  test("photo page has all semantic landmarks including photo navigation", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-2/");
    await expect(page.locator("header.site-header")).toBeVisible();
    await expect(page.locator("main.site-main")).toBeVisible();
    await expect(page.locator("footer.site-footer")).toBeVisible();
    await expect(page.locator("nav.site-nav")).toBeVisible();
    await expect(page.locator('nav.photo-nav[aria-label="Photo navigation"]')).toBeVisible();
    await expect(page.locator('.photo-back-link')).toBeVisible();
  });
});

test.describe("Accessibility - Images Have Alt Text", () => {
  test("all images on home page have non-empty alt text", async ({ page }) => {
    await page.goto("/");
    const images = page.locator("img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      // alt should exist and not be empty (decorative images would use alt="",
      // but photo images should always have descriptive alt text)
      expect(alt).toBeTruthy();
      expect(alt.length).toBeGreaterThan(0);
    }
  });

  test("all images on album page have non-empty alt text", async ({ page }) => {
    await page.goto("/albums/sample-album/");
    const images = page.locator("img");
    const count = await images.count();

    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt).toBeTruthy();
    }
  });

  test("photo page image has descriptive alt text", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");
    const image = page.locator(".photo-page-image img");
    const alt = await image.getAttribute("alt");
    expect(alt).toBeTruthy();
    expect(alt).toContain("sample photo");
  });
});

test.describe("Accessibility - HTML Document Structure", () => {
  test("HTML has lang attribute set to en", async ({ page }) => {
    await page.goto("/");
    const lang = await page.locator("html").getAttribute("lang");
    expect(lang).toBe("en");
  });

  test("page has a meta charset declaration", async ({ page }) => {
    await page.goto("/");
    const charset = page.locator('meta[charset="UTF-8"]');
    await expect(charset).toBeAttached();
  });

  test("page has a viewport meta tag for mobile", async ({ page }) => {
    await page.goto("/");
    const viewport = page.locator('meta[name="viewport"]');
    const content = await viewport.getAttribute("content");
    expect(content).toContain("width=device-width");
  });

  test("page has a meta description", async ({ page }) => {
    await page.goto("/");
    const metaDesc = page.locator('meta[name="description"]');
    const content = await metaDesc.getAttribute("content");
    expect(content).toBeTruthy();
    expect(content.length).toBeGreaterThan(0);
  });

  test("focus-visible styles are defined for links and buttons", async ({ page }) => {
    await page.goto("/");

    const response = await page.request.get("/assets/css/main.css");
    const css = await response.text();
    expect(css).toContain("focus-visible");
  });

  test("decorative elements use aria-hidden=true", async ({ page }) => {
    await page.goto("/albums/sample-album/sample-photo-1/");

    // Back arrow should be aria-hidden
    const backArrow = page.locator('.photo-back-arrow[aria-hidden="true"]');
    const backCount = await backArrow.count();
    expect(backCount).toBeGreaterThanOrEqual(1);

    // Nav arrows should be aria-hidden
    const arrows = page.locator('.photo-nav-arrow[aria-hidden="true"]');
    const arrowCount = await arrows.count();
    expect(arrowCount).toBeGreaterThanOrEqual(1);
  });

  test("theme toggle icons use aria-hidden=true", async ({ page }) => {
    await page.goto("/");
    const sunIcon = page.locator('.icon-sun[aria-hidden="true"]');
    const moonIcon = page.locator('.icon-moon[aria-hidden="true"]');
    await expect(sunIcon).toBeAttached();
    await expect(moonIcon).toBeAttached();
  });
});
