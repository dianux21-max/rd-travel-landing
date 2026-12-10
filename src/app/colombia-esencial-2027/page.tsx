import type { Metadata } from "next";
import { headers } from "next/headers";
import { buildWhatsAppLink } from "@/lib/site-settings";
import { baseOpenGraph } from "@/lib/content";
import {
  faq,
  headline,
  metaDescription,
  metaKeywords,
  objectionBody,
  formCtaLabel,
  CONTENT_NAME,
  PAGE_PATH,
  TRIP_HINT,
  WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER,
} from "@/lib/content-colombia2027";

import Hero from "@/components/colombia2027/Hero";
import Destinations from "@/components/colombia2027/Destinations";
import Includes from "@/components/colombia2027/Includes";
import Departures from "@/components/colombia2027/Departures";
import Itinerary from "@/components/colombia2027/Itinerary";
import Details from "@/components/colombia2027/Details";
import Faq from "@/components/colombia2027/Faq";
import ClosingCta from "@/components/colombia2027/ClosingCta";
import Testimonials from "@/components/captura/Testimonials";
import FinalCta from "@/components/captura/FinalCta";
import Footer from "@/components/captura/Footer";
import StickyMobileCta from "@/components/captura/StickyMobileCta";
import WhatsAppFloatingButton from "@/components/captura/WhatsAppFloatingButton";
import SocialProofPopup from "@/components/captura/SocialProofPopup";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import MetaPixelCampaignEvents from "@/components/MetaPixelCampaignEvents";
import { getRecentLeadSignals } from "@/lib/admin/social-proof";

// Campaign page: noindex, not in sitemap.ts, not linked from /captura.
// TODO: when the Cartagena photo arrives, add opengraph-image.jpg /
// twitter-image.jpg in this folder (see /edad-de-oro-2027) and set heroImage.
export const metadata: Metadata = {
  title: headline,
  description: metaDescription,
  keywords: metaKeywords,
  alternates: { canonical: PAGE_PATH },
  robots: { index: false, follow: true },
  openGraph: {
    ...baseOpenGraph,
    title: headline,
    description: metaDescription,
    url: PAGE_PATH,
  },
  twitter: {
    card: "summary_large_image",
    title: headline,
    description: metaDescription,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ColombiaEsencial2027Page({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const [params, nonce, socialSignals] = await Promise.all([
    searchParams,
    headers().then((h) => h.get("x-nonce") ?? undefined),
    getRecentLeadSignals(),
  ]);

  const utm = {
    utm_source: firstValue(params.utm_source),
    utm_medium: firstValue(params.utm_medium),
    utm_campaign: firstValue(params.utm_campaign),
    utm_content: firstValue(params.utm_content),
    utm_term: firstValue(params.utm_term),
  };

  const whatsappLink = buildWhatsAppLink(WHATSAPP_NUMBER, WHATSAPP_MESSAGE, utm);

  return (
    <>
      <main id="main" className="flex-1">
        <Hero whatsappLink={whatsappLink} />
        <Destinations />
        <Includes />
        <Departures whatsappLink={whatsappLink} />
        <Itinerary />
        <Details />
        <Testimonials objectionBody={objectionBody} />
        <Faq />
        <FinalCta
          ctaLabel={formCtaLabel}
          utm={utm}
          pagePath={PAGE_PATH}
          tripHint={TRIP_HINT}
          heading={
            <>
              Cotiza tu lugar en <span className="holo-text">Colombia Esencial 2027</span>
            </>
          }
          body="Déjanos tus datos y te contactamos por WhatsApp con fechas disponibles y el plan de abonos."
        />
        <ClosingCta whatsappLink={whatsappLink} />
      </main>
      <Footer />
      <StickyMobileCta
        text="Colombia 2027 · desde $28,900"
        label="Informes por WhatsApp"
        whatsappHref={whatsappLink}
        gaOption={CONTENT_NAME}
      />
      <WhatsAppFloatingButton href={whatsappLink} gaOption={CONTENT_NAME} />
      <SocialProofPopup signals={socialSignals} />
      <AnalyticsTracker pagePath={PAGE_PATH} fireOnMount="page_view" utm={utm} />
      <MetaPixelCampaignEvents contentName={CONTENT_NAME} />
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
