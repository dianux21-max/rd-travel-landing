import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { itinerary } from "@/lib/content-colombia2027";

export default function Itinerary() {
  return (
    <section id="itinerario" className="py-12 sm:py-20">
      <Container className="max-w-3xl">
        <Reveal className="text-center">
          <h2 className="font-heading text-fluid-h2 font-extrabold">
            Itinerario <span className="holo-text">día por día</span>
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {itinerary.map((day, index) => (
            <Reveal key={day.day} delay={index * 0.04}>
              <AccordionItem
                title={
                  <span>
                    <span className="text-[var(--violet)]">{day.day}.</span> {day.title}
                  </span>
                }
              >
                <div className="space-y-3 px-5 pb-5 text-sm text-[var(--ink-muted)]">
                  {day.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </AccordionItem>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
