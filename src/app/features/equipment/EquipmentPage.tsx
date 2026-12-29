import type { AppRoute, ProductItem } from '../../core/models/domain.models';
import { PageBanner } from '../../shared/components/PageBanner';
import { EquipmentSection } from './EquipmentSection';

interface EquipmentPageProps {
  quoteIds: string[];
  onToggleQuote: (id: string) => void;
  onInspectProduct: (product: ProductItem) => void;
  onNavigate: (route: AppRoute) => void;
}

export function EquipmentPage({
  quoteIds,
  onToggleQuote,
  onInspectProduct,
  onNavigate,
}: EquipmentPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Catálogo certificado"
        title="Equipamiento de precisión para estaciones y gasocentros."
        description="Dispensadores Mithra, consolas MagLink LX, sondas magnetostrictivas, electrobombas Pompetravaini y sistemas de detección de gas."
        backgroundImage="/assets/teamgas/photos/maintenance_pump_night.jpg"
        backgroundAlt="Mantenimiento técnico en bomba y tuberías de GLP"
        onNavigate={onNavigate}
      />
      <EquipmentSection
        quoteIds={quoteIds}
        onToggleQuote={onToggleQuote}
        onInspectProduct={onInspectProduct}
        onNavigateQuote={() => onNavigate('contacto')}
      />
    </>
  );
}
