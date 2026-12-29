import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { Locale } from "@/lib/i18n";
import SwimAnalysisPage from "@/components/views/swim-analysis-page";
import { getTranslations } from "@/lib/translations";

afterEach(() => {
  cleanup();
  delete process.env.SWIM_ANALYSIS_STRIPE_PAYMENT_LINK;
});

describe.each([
  {
    locale: "en" as const,
    checkoutLabel: "Book Your Swim Analysis — $89",
    title: "Swim Faster with Less Effort — Personal Video Swim Analysis",
    guidelines: "Filming Guidelines",
    reportTiming: "Within 3 business days after we receive your clips",
  },
  {
    locale: "nl" as const,
    checkoutLabel: "Boek je zwemanalyse — $89",
    title: "Zwem sneller met minder moeite — persoonlijke videozwemanalyse",
    guidelines: "Filmrichtlijnen",
    reportTiming: "Binnen 3 werkdagen nadat we je video's ontvangen",
  },
])("swim analysis content ($locale)", (expected) => {
  it("renders the localized booking, filming, delivery, and contact details", () => {
    process.env.SWIM_ANALYSIS_STRIPE_PAYMENT_LINK =
      "https://example.com/swim-checkout";
    const t = getTranslations(expected.locale);
    render(<SwimAnalysisPage locale={expected.locale as Locale} />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      expected.title
    );
    expect(
      screen.getByRole("heading", { name: expected.guidelines })
    ).toBeTruthy();
    expect(
      screen.getAllByRole("link", { name: expected.checkoutLabel })
    ).toHaveLength(2);
    for (const link of screen.getAllByRole("link", {
      name: expected.checkoutLabel,
    })) {
      expect(link.getAttribute("href")).toBe(
        "https://example.com/swim-checkout"
      );
    }
    expect(
      screen.getAllByRole("link", { name: "ward@pellegrims.coach" })
    ).toHaveLength(2);
    expect(
      screen.getByText(expected.reportTiming, { exact: false })
    ).toBeTruthy();

    const bookHeading = screen.getByRole("heading", {
      name: t.swimAnalysis.steps.book.title,
    });
    expect(bookHeading).toBeTruthy();
    expect(
      within(document.body).getByText(t.swimAnalysis.delivery.title)
    ).toBeTruthy();
  });
});
