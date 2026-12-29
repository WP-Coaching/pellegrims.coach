import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getTranslations } from "@/lib/translations";
import Partners from "@/components/sections/partners";

const expectedPartners = [
  { name: "Orca", href: "https://www.orca.com/en-be" },
  {
    name: "Precision Fuel & Hydration",
    href: "https://www.precisionhydration.com/eu/en/",
  },
  { name: "Q36.5", href: "https://www.q36-5.com/en-be/" },
  { name: "cotersus", href: "https://www.cotersus.be/en" },
] as const;

afterEach(cleanup);

describe.each(["en", "nl"] as const)("partner section (%s)", (locale) => {
  it("renders every partner with its destination, safe sponsored-link attributes, and logo name", () => {
    if (!globalThis.IntersectionObserver) {
      Object.defineProperty(globalThis, "IntersectionObserver", {
        configurable: true,
        value: class {
          observe() {}
          unobserve() {}
          disconnect() {}
          takeRecords() {
            return [];
          }
        },
      });
    }
    const t = getTranslations(locale);
    render(<Partners t={t} />);

    expect(
      screen.getByRole("heading", { name: t.partners.title })
    ).toBeTruthy();
    const section = document.getElementById("partners");
    if (!section) throw new Error("Partner section was not rendered");
    expect(within(section).getByText(t.partners.description)).toBeTruthy();

    for (const partner of expectedPartners) {
      const link = within(section).getByRole("link", {
        name: `${t.partners.visitLabel} ${partner.name}`,
      });
      expect(link.getAttribute("href")).toBe(partner.href);
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe(
        "noopener noreferrer sponsored nofollow"
      );
      expect(
        within(link).getByRole("img", { name: partner.name })
      ).toBeTruthy();
    }
  });
});
