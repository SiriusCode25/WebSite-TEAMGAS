import type { AppRoute } from '../../core/models/domain.models';
import { PageBanner } from '../../shared/components/PageBanner';
import { ProjectsSection } from './ProjectsSection';

interface ProjectsPageProps {
  onRequestSimilarProject: (projectName: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ProjectsPage({
  onRequestSimilarProject,
  onNavigate,
}: ProjectsPageProps) {
  return (
    <>
      <PageBanner
        eyebrow="Trayectoria y cumplimiento"
        title="Empresas líderes que confían en teamGAS."
        description="Respaldo técnico en proyectos de infraestructura, mantenimiento y suministro de tanques ante OSINERGMIN, MINEM y OEFA."
        backgroundImage="/assets/teamgas/photos/tank_crane_install.jpg"
        backgroundAlt="Instalación de tanque industrial GLP con grúa"
        onNavigate={onNavigate}
      />
      <ProjectsSection onRequestSimilarProject={onRequestSimilarProject} />
    </>
  );
}
