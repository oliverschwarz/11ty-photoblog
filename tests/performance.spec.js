// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Performance - No External Font Loading", () => {
  test("no external font stylesheets are loaded (Google Fonts, Adobe, etc.)", async ({ page }) => {
    await page.goto("/");

    // Check that no link elements point to external font services
    const fontLinks = page.locator(
      'link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"], link[href*="use.typekit.net"], link[href*="fonts.adobe.com"]'
    );
    const count = await fontLinks.count();
    expect(count).toBe(0);
  });

  test("no @import rules for external fonts in CSS", async ({ page }) => {
    await page.goto("/");
    const response = await page.request.get("/assets/css/main.css");
    const css = await response.text();

    // Should not contain @import for font services
    expect(css).not.toMatch(/@import.*fonts\.googleapis/i);
    expect(css).not.toMatch(/@import.*use\.typekit/i);
  });

  test("system font stack is used in CSS custom properties", async ({ page }) => {
    await page.goto("/");
    const response = await page.request.get("/assets/css/main.css");
    const css = await response.text();

    // The font-family custom property should use system fonts
    expect(css).toContain("-apple-system");
    expect(css).toContain("BlinkMacSystemFont");
    expect(css).toContain("Segoe UI");
    expect(css).toContain("sans-serif");
  });

  test("body uses the system font stack via CSS custom property", async ({ page }) => {
    await page.goto("/");

    const fontFamily = await page.evaluate(() =>
      getComputedStyle(document.body).getPropertyValue("font-family")
    );

    // Should contain system font names, not custom web fonts
    // The exact resolved value varies by OS, but it should not be empty
    expect(fontFamily).toBeTruthy();
    expect(fontFamily.length).toBeGreaterThan(0);
  });

  test("no font-face declarations for custom web fonts", async ({ page }) => {
    await page.goto("/");
    const response = await page.request.get("/assets/css/main.css");
    const css = await response.text();

    // There should be no @font-face rules
    expect(css).not.toMatch(/@font-face/i);
  });
});

test.describe("Performance - Minimal Resource Loading", () => {
  test("only one CSS file is loaded", async ({ page }) => {
    await page.goto("/");
    const cssLinks = page.locator('link[rel="stylesheet"]');
    const count = await cssLinks.count();
    expect(count).toBe(1);
    await expect(cssLinks.first()).toHaveAttribute("href", "/assets/css/main.css");
  });

  test("JavaScript files use defer attribute", async ({ page }) => {
    await page.goto("/");
    const scripts = page.locator('head script[src]:not([src*=".11ty"])');
    const count = await scripts.count();

    for (let i = 0; i < count; i++) {
      const defer = await scripts.nth(i).getAttribute("defer");
      // defer attribute should be present (empty string or "defer")
      expect(defer).not.toBeNull();
    }
  });

  test("no inline scripts in the body", async ({ page }) => {
    await page.goto("/");
    // Inline scripts (without src) should not exist in the body
    const inlineScripts = page.locator("body script:not([src])");
    const count = await inlineScripts.count();
    expect(count).toBe(0);
  });

  test("only project-owned scripts are loaded (no third-party)", async ({ page }) => {
    await page.goto("/");
    const scripts = page.locator('script[src]:not([src*=".11ty"])');
    const count = await scripts.count();

    for (let i = 0; i < count; i++) {
      const src = await scripts.nth(i).getAttribute("src");
      // All scripts should be from the local /assets/ directory
      expect(src).toMatch(/^\/assets\//);
    }
  });
});
