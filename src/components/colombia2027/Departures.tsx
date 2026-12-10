import { Icon } from "@iconify/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import WhatsAppCta from "@/components/colombia2027/WhatsAppCta";
import { departures } from "@/lib/content-colombia2027";

export default function Departures({ whatsappLink }: { whatsappLink: string }) {
  return (
    <section id="fechas" className="py-12 sm:py-20">
      <Container className="max-w-3xl">
        <Reveal className="glass-strong glass-highlight rounded-[var(--radius-xl)] p-6 text-center sm:p-10">
          <Icon
            icon="solar:calendar-mark-bold-duotone"
            width={32}
            height={32}
            className="mx-auto text-[var(--violet)]"
          />
          <h2 className="font-heading text-fluid-h2 mt-3 font-extrabold">{departures.title}</h2>

          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {departures.months.map((m) => (
              <li key={m.month} className="glass rounded-[var(--radius-md)] px-3 py-3">
                <p className="text-xs font-semibold tracking-wide text-[var(--ink-faint)] uppercase">
                  {m.month}
                </p>
                <p className="font-heading mt-0.5 text-lg font-bold">{m.days}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1 text-sm text-[var(--ink-muted)]">
            {departures.footnotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <WhatsAppCta href={whatsappLink} location="fechas" className="w-full sm:w-auto" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
