import CtaButton from "@/components/ui/CtaButton";
import { ctaLabel, CONTENT_NAME } from "@/lib/content-colombia2027";

// "Quiero informes por WhatsApp". gaOption = trip name, so GA4 clic_whatsapp
// gets opcion and Meta Contact gets content_name "Colombia Esencial 2027".
export default function WhatsAppCta({
  href,
  location,
  className = "",
}: {
  href: string;
  location: string;
  className?: string;
}) {
  return (
    <CtaButton
      href={href}
      external
      pulse
      size="lg"
      icon="ic:baseline-whatsapp"
      dataTrack="whatsapp_click"
      gaLocation={location}
      gaOption={CONTENT_NAME}
      className={className}
    >
      {ctaLabel}
    </CtaButton>
  );
}
