import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  looplogicBugFormUrl,
  looplogicExitFormUrl,
  looplogicFeatureFormUrl,
} from "../src/data/site";
import { isSitemapPage } from "../src/data/sitemap";

test("tester welcome page is hidden from search and the sitemap", async ({ page }) => {
  await page.goto("/looplogic/welcome");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(isSitemapPage("https://scubadeving.com/looplogic/welcome/")).toBe(false);
});

test("tester welcome page links the three real forms and no placeholders", async ({ page }) => {
  await page.goto("/looplogic/welcome");
  for (const url of [looplogicBugFormUrl, looplogicFeatureFormUrl, looplogicExitFormUrl]) {
    await expect(page.locator(`a[href="${url}"]`)).toHaveCount(1);
  }
  expect(await page.content()).not.toMatch(/\[[A-Z_]*FORM_ID\]/);
});

test("tester welcome page names both install channels", async ({ page }) => {
  await page.goto("/looplogic/welcome");
  const main = page.locator("main");
  await expect(main).toContainText("Firebase App Distribution");
  await expect(main).toContainText("TestFlight");
  await expect(main).not.toContainText("Google Play");
});

test("tester welcome page has no WCAG 2.1 AA violations", async ({ page }) => {
  await page.goto("/looplogic/welcome");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
