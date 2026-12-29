import type { AppRoute } from '../../core/models/domain.models';
import { PageBanner } from '../../shared/components/PageBanner';
import { AboutSection } from './AboutSection';
import { VideoCultureSection } from './VideoCultureSection';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Quiénes somos"
        title="Más de 15 años impulsando proyectos energéticos seguros."
        description="Ingeniería peruana, equipo calificado y compromiso real desde la consultoría inicial hasta el mantenimiento 24 horas."
        backgroundImage="/assets/teamgas/photos/team_plant_sunset.jpg"
        backgroundAlt="Equipo técnico de TEAMGAS en planta de hidrocarburos"
        onNavigate={onNavigate}
      />
      <AboutSection />
      <VideoCultureSection />
    </>
  );
}
