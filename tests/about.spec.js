// @ts-check
import { test, expect } from "@playwright/test";

test.describe("About Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/about/");
  });

  test("loads successfully and returns 200", async ({ page }) => {
    const response = await page.goto("/about/");
    expect(response.status()).toBe(200);
  });

  test("has the correct page title", async ({ page }) => {
    await expect(page).toHaveTitle(/About.*Photoblog/);
  });

  test("has a meta description", async ({ page }) => {
    const metaDesc = page.locator('meta[name="description"]');
    const content = await metaDesc.getAttribute("content");
    expect(content).toBeTruthy();
    expect(content.length).toBeGreaterThan(0);
  });

  test("uses the page layout with prose class for readable typography", async ({ page }) => {
    const article = page.locator("article.page.prose");
    await expect(article).toBeVisible();
  });

  test("displays an h1 heading that says About", async ({ page }) => {
    const heading = page.locator("article.prose h1");
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText("About");
  });

  test("contains content paragraphs", async ({ page }) => {
    const paragraphs = page.locator("article.prose p");
    const count = await paragraphs.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test("contains section headings (h2)", async ({ page }) => {
    const h2s = page.locator("article.prose h2");
    const count = await h2s.count();
    expect(count).toBeGreaterThanOrEqual(1);

    // Expected sections from the about.md content
    const headingTexts = [];
    for (let i = 0; i < count; i++) {
      headingTexts.push(await h2s.nth(i).textContent());
    }
    expect(headingTexts).toContain("What I Shoot");
    expect(headingTexts).toContain("Philosophy");
    expect(headingTexts).toContain("Equipment");
    expect(headingTexts).toContain("Get in Touch");
  });

  test("contains an equipment list", async ({ page }) => {
    const list = page.locator("article.prose ul");
    await expect(list).toBeVisible();
    const items = list.locator("li");
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });
});
