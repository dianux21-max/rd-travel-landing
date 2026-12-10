import { Icon } from "@iconify/react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { includes } from "@/lib/content-colombia2027";

export default function Includes() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-fluid-h2 font-extrabold">
            <span className="holo-text">Incluye</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {includes.map((item, index) => (
            <Reveal key={item.label} delay={(index % 4) * 0.06}>
              <div className="glass flex h-full items-center gap-3 rounded-[var(--radius-lg)] p-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "color-mix(in srgb, var(--green) 16%, transparent)" }}
                >
                  <Icon icon={item.icon} width={20} height={20} color="var(--green)" />
                </div>
                <p className="text-sm font-semibold">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
