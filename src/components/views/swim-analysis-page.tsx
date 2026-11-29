import type { Metadata, ResolvingMetadata } from "next";
import {
  MarketingHero,
  MarketingSection,
} from "@/components/sections/marketing-section";
import { CallToActionLink } from "@/components/ui/button";
import { FramedImage } from "@/components/ui/framed-image";
import { Link } from "@/components/ui/link";
import { TitledList } from "@/components/ui/titled-list";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getLocalizedPagePath } from "@/lib/site-routes";
import { getTranslations } from "@/lib/translations";

const coachEmail = "ward@pellegrims.coach";
const coachEmailUrl = `mailto:${coachEmail}`;

export function getSwimAnalysisMetadata(
  locale: Locale,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { title, description } = getTranslations(locale).swimAnalysis.meta;

  return buildPageMetadata({
    locale,
    title,
    description,
    currentPath: getLocalizedPagePath("swim-analysis", locale),
    languagePaths: {
      en: getLocalizedPagePath("swim-analysis", "en"),
      nl: getLocalizedPagePath("swim-analysis", "nl"),
    },
    parent,
  });
}

export default function SwimAnalysisPage({ locale }: { locale: Locale }) {
  const t = getTranslations(locale).swimAnalysis;
  const checkout = process.env.SWIM_ANALYSIS_STRIPE_PAYMENT_LINK;
  const emailLink = <Link href={coachEmailUrl}>{coachEmail}</Link>;
  const action = checkout ? (
    <CallToActionLink href={checkout}>{t.cta}</CallToActionLink>
  ) : (
    <p>
      {t.unavailable}{" "}
      <Link href={coachEmailUrl} variant="inverted">
        {coachEmail}
      </Link>
      .
    </p>
  );
  return (
    <article>
      <MarketingHero
        label={t.label}
        title={t.title}
        description={t.description}
        action={action}
        actionNote={checkout ? t.promo : undefined}
        mediaSize="large"
        media={
          <FramedImage
            src="/images/swim-analysis-hero.webp"
            alt={t.imageAlt}
            width={1080}
            height={607}
            sizes="(min-width: 1024px) 288px, (min-width: 640px) 232px, 184px"
          />
        }
      />
      <MarketingSection title={t.benefitsTitle}>
        <TitledList variant="grid" items={t.benefits} />
      </MarketingSection>
      <MarketingSection title={t.stepsTitle} tone="muted">
        <TitledList
          variant="numbered"
          items={[
            t.steps.book,
            {
              title: t.steps.film.title,
              description: (
                <>
                  {t.steps.film.description} {emailLink}.
                </>
              ),
            },
            t.steps.report,
          ]}
        />
      </MarketingSection>
      <MarketingSection
        title={t.guidelinesTitle}
        description={t.guidelinesDescription}
        tone="accent"
      >
        <TitledList
          variant="grid"
          items={[
            ...t.guidelines,
            {
              title: t.delivery.title,
              description: (
                <>
                  {t.delivery.description} {emailLink}.
                </>
              ),
            },
          ]}
        />
      </MarketingSection>
      <MarketingSection
        title={t.closingTitle}
        description={t.closingDescription}
        tone="dark"
        action={action}
      />
    </article>
  );
}
