import { test, expect } from "@playwright/test";

const ROUTES = ["/", "/info", "/lore", "/poradnik", "/panel", "/regulamin"] as const;

for (const path of ROUTES) {
  test(`renders ${path} without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`console.error: ${m.text()}`);
    });
    page.on("requestfailed", (r) => {
      // Ignore analytics / third-party noise; only flag same-origin failures.
      const url = r.url();
      if (url.startsWith("http://localhost")) {
        errors.push(`requestfailed: ${url} ${r.failure()?.errorText ?? ""}`);
      }
    });

    const res = await page.goto(path, { waitUntil: "networkidle" });
    expect(res?.ok(), `HTTP status for ${path}`).toBeTruthy();

    // Header + main nav visible on every page.
    await expect(page.getByRole("link", { name: /nightstate/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /panel/i }).first()).toBeVisible();

    expect(errors, `runtime errors on ${path}`).toEqual([]);
  });
}

test("main navigation switches routes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /regulamin/i }).first().click();
  await expect(page).toHaveURL(/\/regulamin$/);
  await page.getByRole("link", { name: /o serwerze/i }).first().click();
  await expect(page).toHaveURL(/\/info$/);
});
