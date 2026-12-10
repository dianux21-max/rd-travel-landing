import { Icon } from "@iconify/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { destinations } from "@/lib/content-colombia2027";

export default function Destinations() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-fluid-h2 font-extrabold">
            <span className="holo-text">4 destinos</span> en un solo viaje
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest, index) => (
            <Reveal key={dest.name} delay={index * 0.08}>
              <div className="glass lift flex h-full gap-4 rounded-[var(--radius-lg)] p-5 lg:flex-col">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "color-mix(in srgb, var(--violet) 18%, transparent)" }}
                >
                  <Icon icon={dest.icon} width={22} height={22} color="var(--violet)" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold">{dest.name}</h3>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">{dest.line}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
