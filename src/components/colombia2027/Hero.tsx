import Image from "next/image";
import { Icon } from "@iconify/react";
import Container from "@/components/ui/Container";
import WhatsAppCta from "@/components/colombia2027/WhatsAppCta";
import {
  eyebrow,
  headlineMain,
  headlineSub,
  subheadline,
  price,
  priceDetail,
  priceNote,
  deposit,
  depositValidity,
  heroImage,
  ctaNote,
  priceBadge,
} from "@/lib/content-colombia2027";

// Mobile-first: most visitors come from an ad on a phone, so title, price,
// apartado and the WhatsApp button must all fit above the fold at 375px.
// When heroImage is set it sits behind the text on mobile (darkened) and
// beside it on desktop, like /edad-de-oro-2027.
export default function Hero({ whatsappLink }: { whatsappLink: string }) {
  return (
    <section className="relative overflow-hidden pt-4 pb-12 sm:pt-20 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[140%]"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(139,63,232,0.35), transparent 70%), radial-gradient(50% 40% at 90% 30%, rgba(194,41,138,0.22), transparent 70%)",
        }}
      />
      {heroImage && (
        <div aria-hidden="true" className="absolute inset-0 -z-10 lg:hidden">
          <Image src={heroImage.src} alt="" fill priority sizes="100vw" className="object-cover" />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(18,11,30,0.5) 0%, rgba(18,11,30,0.55) 70%, rgba(18,11,30,0.92) 100%)" }}
          />
        </div>
      )}

      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--violet)]">
            <span className="dot-online" aria-hidden="true" />
            {eyebrow}
          </span>

          <h1 className="font-heading text-fluid-h1 mt-2.5 font-extrabold">
            <span className="holo-text">{headlineMain}</span>{" "}
            <span className="mt-1 block text-2xl text-[var(--ink)] sm:text-4xl">{headlineSub}</span>
          </h1>

          <p className="mt-2 text-sm font-semibold text-[var(--ink)] sm:text-lg">{subheadline}</p>

          {/* Solid-ish fill so the small print stays readable over the mobile photo. */}
          <div
            className="glass-strong glass-highlight mx-auto mt-3 max-w-md rounded-[var(--radius-lg)] px-4 py-2.5 sm:mt-4 sm:px-5 sm:py-4 lg:mx-0"
            style={{ background: "rgba(18,11,30,0.78)" }}
          >
            <span className="glass mb-1.5 inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-[var(--amber)] sm:text-xs">
              {priceBadge}
            </span>
            <p className="font-heading holo-text text-2xl font-extrabold sm:text-4xl">{price}</p>
            <p className="text-sm text-[var(--ink-muted)]">{priceDetail}</p>
            <p className="mt-1 text-xs text-[var(--ink-faint)]">{priceNote}</p>
            <p className="mt-2 flex items-center justify-center gap-2 border-t border-white/10 pt-2 text-sm font-semibold text-[var(--ink)] lg:justify-start">
              <Icon
                icon="solar:wallet-money-bold-duotone"
                width={20}
                height={20}
                className="shrink-0 text-[var(--green)]"
              />
              {deposit}
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-faint)]">{depositValidity}</p>
          </div>

          <div className="mt-3 flex flex-col items-center gap-1.5 sm:mt-4 lg:items-start">
            <WhatsAppCta href={whatsappLink} location="hero" className="w-full sm:w-auto" />
            <p className="flex items-center gap-1.5 text-xs text-[var(--ink-faint)]">
              <Icon icon="solar:shield-check-bold" width={16} height={16} />
              {ctaNote}
            </p>
          </div>
        </div>

        {heroImage ? (
          <div className="relative hidden aspect-[4/3] w-full max-w-lg overflow-hidden rounded-[var(--radius-xl)] lg:block">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              priority
              sizes="40vw"
              className="object-cover"
            />
          </div>
        ) : (
          // Placeholder until the Cartagena photo arrives (see heroImage).
          <div
            aria-hidden="true"
            className="glass relative hidden aspect-[4/3] w-full max-w-lg items-center justify-center overflow-hidden rounded-[var(--radius-xl)] lg:flex"
            style={{
              background:
                "radial-gradient(80% 80% at 30% 20%, rgba(139,63,232,0.45), transparent 70%), radial-gradient(70% 70% at 80% 90%, rgba(194,41,138,0.4), transparent 70%)",
            }}
          >
            <Icon icon="solar:map-point-wave-bold-duotone" width={96} height={96} className="text-white/30" />
          </div>
        )}
      </Container>
    </section>
  );
}
