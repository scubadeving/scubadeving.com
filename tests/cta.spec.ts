import { test, expect } from "@playwright/test";

const mailtoParams = (href: string) => {
  const url = new URL(href);
  return { to: url.pathname, subject: url.searchParams.get("subject"), body: url.searchParams.get("body") };
};

test("LoopLogic alpha buttons email the beta mailbox with a body to fill in", async ({ page }) => {
  await page.goto("/looplogic");
  const links = page.getByRole("link", { name: /Express interest/ });
  expect(await links.count()).toBe(2);
  for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute("href") ?? ""))) {
    const { to, subject, body } = mailtoParams(href);
    expect(to).toBe("beta@scubadeving.com");
    expect(subject).toBe("LoopLogic alpha interest");
    expect(body).toContain("Platform (Android or iPhone):");
    expect(body).toContain("Email address for the invite:");
    expect(body).toContain("Rebreather you dive:");
  }
});

test("HydroVault contact buttons keep a subject only", async ({ page }) => {
  await page.goto("/hydrovault");
  const links = page.getByRole("link", { name: /Get in touch/ });
  expect(await links.count()).toBeGreaterThan(0);
  for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute("href") ?? ""))) {
    const { to, subject, body } = mailtoParams(href);
    expect(to).toBe("beta@scubadeving.com");
    expect(subject).toBe("HydroVault interest");
    expect(body).toBeNull();
  }
});
