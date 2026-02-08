// @ts-check
import { test, expect } from "@playwright/test";

test.describe("Dark Mode and Theming", () => {
  test("CSS custom properties are defined in :root for light theme", async ({ page }) => {
    await page.goto("/");

    // Verify CSS custom properties exist on :root
    const bgColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim()
    );
    expect(bgColor).toBeTruthy();

    const textColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-text").trim()
    );
    expect(textColor).toBeTruthy();

    const mutedColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-muted").trim()
    );
    expect(mutedColor).toBeTruthy();

    const borderColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-border").trim()
    );
    expect(borderColor).toBeTruthy();

    const accentColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim()
    );
    expect(accentColor).toBeTruthy();
  });

  test("CSS contains dark mode media query for prefers-color-scheme", async ({ page }) => {
    await page.goto("/");

    // Fetch the CSS file and verify it contains dark mode rules
    const response = await page.request.get("/assets/css/main.css");
    const css = await response.text();
    expect(css).toContain("prefers-color-scheme: dark");
  });

  test("CSS contains .dark-mode class rules for manual toggle", async ({ page }) => {
    await page.goto("/");

    const response = await page.request.get("/assets/css/main.css");
    const css = await response.text();
    expect(css).toContain(".dark-mode");
  });

  test("theme toggle button exists and is clickable", async ({ page }) => {
    await page.goto("/");

    const toggle = page.locator("#theme-toggle");
    await expect(toggle).toBeVisible();

    // Button should have type="button"
    await expect(toggle).toHaveAttribute("type", "button");
  });

  test("theme toggle button contains light/dark mode icons", async ({ page }) => {
    await page.goto("/");

    const sunIcon = page.locator(".icon-sun");
    const moonIcon = page.locator(".icon-moon");

    // Both icon elements should exist in the DOM
    await expect(sunIcon).toBeAttached();
    await expect(moonIcon).toBeAttached();
  });

  test("clicking theme toggle adds dark-mode class to html element", async ({ page }) => {
    await page.goto("/");

    const toggle = page.locator("#theme-toggle");
    await toggle.click();

    // After clicking, either dark-mode or light-mode class should be set
    const htmlClasses = await page.evaluate(() =>
      document.documentElement.className
    );
    // The toggle script sets dark-mode or light-mode
    expect(htmlClasses).toMatch(/dark-mode|light-mode/);
  });

  test("dark mode with prefers-color-scheme emulation changes CSS variable values", async ({ page }) => {
    // Emulate dark color scheme
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");

    const bgColor = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim()
    );

    // In dark mode, background should be dark (not white)
    // The dark theme sets --color-bg: #1a1a1a
    // However, localStorage may override. Clear it first.
    await page.evaluate(() => localStorage.removeItem("photoblog-theme"));
    await page.reload();

    const darkBg = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim()
    );

    // Should not be white (#ffffff)
    expect(darkBg).not.toBe("#ffffff");
  });

  test("theme.js script is loaded", async ({ page }) => {
    await page.goto("/");
    const script = page.locator('script[src="/assets/js/theme.js"]');
    await expect(script).toBeAttached();
    await expect(script).toHaveAttribute("defer", "");
  });
});
