import { expect, test } from "@playwright/test";

test("does not render partners on a non-homepage route", async ({ page }) => {
  await page.goto("/en/general-terms");
  await expect(page.locator("#partners")).toHaveCount(0);
});
