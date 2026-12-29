import { expect, test } from "@playwright/test";

test("swim analysis route is reachable from the English navigation", async ({
  page,
}) => {
  await page.goto("/en/");
  const mobileMenu = page.getByRole("button", {
    name: "Toggle navigation menu",
  });
  if (await mobileMenu.isVisible()) await mobileMenu.click();
  await page.getByRole("link", { name: "Swim Analysis", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/swim-analysis\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Personal Video Swim Analysis"
  );
});

test("Dutch swim analysis route renders its localized title", async ({
  page,
}) => {
  await page.goto("/nl/zwemanalyse/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "persoonlijke videozwemanalyse"
  );
});
