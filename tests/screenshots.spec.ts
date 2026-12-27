import { test, expect } from "@playwright/test";

const pages = [
  { url: "/hydrovault", min: 4 },
  { url: "/looplogic", min: 10 },
];

for (const { url, min } of pages) {
  test(`${url} screenshots all load and have alt text`, async ({ page }) => {
    await page.goto(url);
    await page.evaluate(() => {
      document.querySelectorAll("img[loading=lazy]").forEach((i) => ((i as HTMLImageElement).loading = "eager"));
    });
    const imgs = page.locator('[role="region"] img');
    expect(await imgs.count()).toBeGreaterThanOrEqual(min);
    await expect
      .poll(() => imgs.evaluateAll((els) => els.filter((e) => !(e as HTMLImageElement).naturalWidth).length))
      .toBe(0);
    const alts = await imgs.evaluateAll((els) => els.map((e) => (e as HTMLImageElement).alt));
    for (const alt of alts) expect(alt.length).toBeGreaterThan(30);
  });

  test(`${url} has no screenshot placeholder boxes`, async ({ page }) => {
    await page.goto(url);
    await expect(page.getByText("screenshot", { exact: true })).toHaveCount(0);
  });
}

test("screenshot galleries are keyboard reachable and named", async ({ page }) => {
  await page.goto("/looplogic");
  const regions = page.locator('[role="region"][tabindex="0"][aria-label*="screenshots"]');
  expect(await regions.count()).toBe(2);
  for (const label of await regions.evaluateAll((els) => els.map((e) => e.getAttribute("aria-label")))) {
    expect(label).toMatch(/scroll sideways/);
  }
});
