import { expect, test, type Page } from "@playwright/test";

async function openSwimAnalysis(page: Page, label: string) {
  const mobileMenu = page.getByRole("button", {
    name: "Toggle navigation menu",
  });
  if (await mobileMenu.isVisible()) {
    await mobileMenu.click();
  }
  await page.getByRole("link", { name: label, exact: true }).click();
}

test("swimmers can find the booking and filming instructions", async ({
  page,
}) => {
  await page.goto("/en/");
  await openSwimAnalysis(page, "Swim Analysis");
  await expect(page).toHaveURL(/\/en\/swim-analysis\/$/);
  await expect(page).toHaveTitle(
    "Video Swim Analysis | Ward Pellegrims Coaching"
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Personal Video Swim Analysis"
  );
  const bookingLinks = page.getByRole("link", {
    name: "Book Your Swim Analysis — $89",
  });
  await expect(bookingLinks).toHaveCount(2);
  for (const link of await bookingLinks.all()) {
    await expect(link).toHaveAttribute(
      "href",
      "https://example.com/swim-checkout"
    );
  }
  await expect(
    page.getByRole("heading", { name: "Filming Guidelines" })
  ).toBeVisible();
  const emailLinks = page.getByRole("link", {
    name: "ward@pellegrims.coach",
    exact: true,
  });
  await expect(emailLinks).toHaveCount(2);
  for (const link of await emailLinks.all()) {
    await expect(link).toHaveAttribute("href", "mailto:ward@pellegrims.coach");
  }
  await expect(
    page.getByText("Within 3 business days after we receive your clips")
  ).toBeVisible();
});

test("swim analysis is available in Dutch", async ({ page }) => {
  await page.goto("/nl/");
  await openSwimAnalysis(page, "Zwemanalyse");
  await expect(page).toHaveURL(/\/nl\/zwemanalyse\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "persoonlijke videozwemanalyse"
  );
  await expect(
    page.getByRole("link", { name: "Boek je zwemanalyse — $89" })
  ).toHaveCount(2);
  await expect(
    page.locator('a[href="mailto:ward@pellegrims.coach"]')
  ).toHaveCount(2);
});
