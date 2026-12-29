import type { AppRoute } from '../../core/models/domain.models';
import { PageBanner } from '../../shared/components/PageBanner';
import { ContactSection } from './ContactSection';
import { TeamgasMap } from './TeamgasMap';

interface ContactPageProps {
  quoteIds: string[];
  onRemoveQuoteItem: (id: string) => void;
  prefilledService: string;
  onNavigate: (route: AppRoute) => void;
}

export function ContactPage({
  quoteIds,
  onRemoveQuoteItem,
  prefilledService,
  onNavigate,
}: ContactPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Contacto y ubicación"
        title="Cotiza tu proyecto o visítanos en Chupaca."
        description="Atención directa por WhatsApp para cotizaciones de obra, suministro de equipos, licitaciones y soporte técnico en todo el Perú."
        backgroundImage="/assets/teamgas/photos/hero_station.jpg"
        backgroundAlt="Estación de servicio iluminada al atardecer"
        onNavigate={onNavigate}
      />
      <ContactSection
        quoteIds={quoteIds}
        onRemoveQuoteItem={onRemoveQuoteItem}
        prefilledService={prefilledService}
      />
      <TeamgasMap />
    </>
  );
}
