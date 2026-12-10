import { Icon } from "@iconify/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { notIncluded, hotels, note, requirements } from "@/lib/content-colombia2027";

function Title({ icon, children }: { icon: string; children: string }) {
  return (
    <span className="flex items-center gap-3">
      <Icon icon={icon} width={22} height={22} className="shrink-0 text-[var(--violet)]" />
      {children}
    </span>
  );
}

const body = "px-5 pb-5 text-sm text-[var(--ink-muted)]";

export default function Details() {
  return (
    <section className="py-12 sm:py-20">
      <Container className="max-w-3xl">
        <Reveal className="text-center">
          <h2 className="font-heading text-fluid-h2 font-extrabold">Lo que debes saber</h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          <Reveal>
            <AccordionItem title={<Title icon="solar:close-circle-bold-duotone">No incluye</Title>}>
              <ul className={`${body} list-disc space-y-1.5 pl-10`}>
                {notIncluded.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </AccordionItem>
          </Reveal>

          <Reveal delay={0.04}>
            <AccordionItem
              title={<Title icon="solar:buildings-2-bold-duotone">Hoteles previstos o similares</Title>}
            >
              <ul className={`${body} space-y-1.5`}>
                {hotels.map((h) => (
                  <li key={h.city}>
                    <span className="font-semibold text-[var(--ink)]">{h.city}:</span> {h.name}
                  </li>
                ))}
              </ul>
            </AccordionItem>
          </Reveal>

          <Reveal delay={0.08}>
            <AccordionItem title={<Title icon="solar:info-circle-bold-duotone">Nota</Title>}>
              <p className={body}>{note}</p>
            </AccordionItem>
          </Reveal>

          <Reveal delay={0.12}>
            <AccordionItem title={<Title icon="solar:passport-bold-duotone">Requisitos de viaje</Title>}>
              <div className={`${body} space-y-2`}>
                <p>{requirements.adults}</p>
                <p>{requirements.minors}</p>
                <p>
                  {requirements.checkMig}{" "}
                  <a
                    href={requirements.checkMigUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all font-semibold text-[var(--sky)] underline underline-offset-4"
                  >
                    {requirements.checkMigUrl}
                  </a>
                </p>
              </div>
            </AccordionItem>
          </Reveal>
        </div>

        <p className="mt-6 text-center text-sm text-[var(--ink-faint)]">
          <a href="/terminos" className="tap-target underline underline-offset-4 hover:text-[var(--ink)]">
            *Aplican términos y condiciones
          </a>
        </p>
      </Container>
    </section>
  );
}
