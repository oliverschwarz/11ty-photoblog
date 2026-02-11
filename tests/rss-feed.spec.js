// @ts-check
import { test, expect } from "@playwright/test";

test.describe("RSS/Atom Feed", () => {
  test("feed.xml endpoint returns 200", async ({ request }) => {
    const response = await request.get("/feed.xml");
    expect(response.status()).toBe(200);
  });

  test("feed.xml starts with XML declaration on the first line", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();

    // XML declaration must be the very first characters — no leading whitespace
    expect(body).toMatch(/^<\?xml version="1\.0" encoding="utf-8"\?>/);
  });

  test("feed.xml contains valid Atom feed structure", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();

    // Must have Atom feed namespace
    expect(body).toContain('<feed xmlns="http://www.w3.org/2005/Atom">');

    // Must close the feed element
    expect(body).toContain("</feed>");
  });

  test("feed contains the site title", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();
    expect(body).toContain("<title>Photoblog</title>");
  });

  test("feed contains the site description as subtitle", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();
    expect(body).toContain("<subtitle>");
    expect(body).toContain("photoblog");
  });

  test("feed contains author information", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();
    expect(body).toContain("<author>");
    expect(body).toContain("<name>");
  });

  test("feed contains self-referencing link", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();
    expect(body).toContain('rel="self"');
    expect(body).toContain('type="application/atom+xml"');
  });

  test("feed contains at least one entry for sample album photos", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();

    // Count entry elements
    const entryCount = (body.match(/<entry>/g) || []).length;
    expect(entryCount).toBeGreaterThanOrEqual(1);
  });

  test("feed entries contain required Atom fields (title, link, id, updated)", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();

    // Extract the first entry
    const entryMatch = body.match(/<entry>([\s\S]*?)<\/entry>/);
    expect(entryMatch).toBeTruthy();

    const entry = entryMatch[1];
    expect(entry).toContain("<title>");
    expect(entry).toContain("<link");
    expect(entry).toContain("<id>");
    expect(entry).toContain("<updated>");
  });

  test("feed entries reference the sample album photos", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();

    expect(body).toContain("sample-album");
    expect(body).toContain("Sample Album");
  });

  test("feed entries contain content with image references", async ({ request }) => {
    const response = await request.get("/feed.xml");
    const body = await response.text();

    // Entries should contain CDATA content with img tags
    expect(body).toContain("<content");
    expect(body).toContain("<img");
    expect(body).toContain(".webp");
  });

  test("HTML head contains feed autodiscovery link", async ({ page }) => {
    await page.goto("/");
    const feedLink = page.locator('link[rel="alternate"][type="application/atom+xml"]');
    await expect(feedLink).toHaveAttribute("href", "/feed.xml");
    await expect(feedLink).toHaveAttribute("title", /Feed/);
  });
});
