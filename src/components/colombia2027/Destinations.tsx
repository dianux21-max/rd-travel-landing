import Image from "next/image";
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
              <div className="glass lift h-full overflow-hidden rounded-[var(--radius-lg)]">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={dest.image}
                    alt={dest.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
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
