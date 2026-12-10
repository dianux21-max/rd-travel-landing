"use client";

import { AccordionItem } from "@/components/ui/AccordionItem";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { faq } from "@/lib/content-edaddeoro2027";

export default function Faq() {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <Reveal className="text-center">
          <h2 className="font-heading text-fluid-h2 font-extrabold">
            Preguntas frecuentes de este viaje
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {faq.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.05}>
              <AccordionItem title={item.question} defaultOpen={index === 0}>
                <p className="px-5 pb-4 text-sm text-[var(--ink-muted)]">{item.answer}</p>
              </AccordionItem>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
