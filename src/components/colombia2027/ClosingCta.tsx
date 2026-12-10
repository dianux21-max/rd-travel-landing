import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import WhatsAppCta from "@/components/colombia2027/WhatsAppCta";

// Final WhatsApp button, after the form (the form keeps id="formulario").
export default function ClosingCta({ whatsappLink }: { whatsappLink: string }) {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-heading text-fluid-h3 font-bold">
            ¿Prefieres escribirnos <span className="holo-text">directo</span>?
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppCta href={whatsappLink} location="final" className="w-full sm:w-auto" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
