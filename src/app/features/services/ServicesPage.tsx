import type { AppRoute } from '../../core/models/domain.models';
import { PageBanner } from '../../shared/components/PageBanner';
import { ServicesSection } from './ServicesSection';

interface ServicesPageProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ServicesPage({
  onSelectServiceForQuote,
  onNavigate,
}: ServicesPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Nuestros servicios"
        title="Soluciones integrales para cada etapa de su proyecto."
        description="Consultoría regulatoria, ingeniería y construcción, mantenimiento 24 horas y monitoreo ambiental bajo normativa vigente."
        backgroundImage="/assets/teamgas/photos/engineer_blueprint_sky.jpg"
        backgroundAlt="Ingeniero de TEAMGAS revisando planos en obra"
        onNavigate={onNavigate}
      />
      <ServicesSection
        onSelectServiceForQuote={onSelectServiceForQuote}
        onNavigateEquipment={() => onNavigate('equipamiento')}
      />
    </>
  );
}
