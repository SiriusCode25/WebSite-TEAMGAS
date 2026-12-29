import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COMPANY_CONFIG,
  REGULATORY_BODIES,
} from '../../core/config/company.config';
import type { ProjectCategory } from '../../core/models/domain.models';
import { filterProjects } from '../../core/services/catalog.service';
import { useReveal } from '../../shared/hooks/useReveal';
import { PROJECT_FILTERS, PROJECTS_DATA } from './data/projects.data';

interface ProjectsSectionProps {
  onRequestSimilarProject: (projectName: string) => void;
}

export function ProjectsSection({
  onRequestSimilarProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('todos');
  const { ref, visible } = useReveal();

  const featured = useMemo(() => PROJECTS_DATA.filter((p) => p.featured), []);
  const filteredList = useMemo(
    () => filterProjects(PROJECTS_DATA, filter),
    [filter],
  );

  return (
    <section
      id="proyectos"
      className="bg-white py-16 text-[#111315] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#A96B00]">Experiencia comprobada</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111315]">
              Empresas que confían en teamGAS.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#525760]">
              Construimos relaciones de confianza con empresas líderes del sector hidrocarburos, brindando soluciones integrales con calidad, seguridad y compromiso.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/9] overflow-hidden bg-[#141619]">
              <img
                src={COMPANY_CONFIG.stationMono}
                alt="Estación de servicio TEAMGAS en fotografía arquitectónica monocromática"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((client) => (
            <div
              key={client.id}
              className="group flex flex-col justify-between bg-white p-7 transition-colors duration-200 hover:bg-[#FAFAF8]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#A96B00] tabular-nums">
                    {client.index}
                  </span>
                  <span className="text-xs text-[#6B7280]">{client.categoryLabel}</span>
                </div>
                <h3 className="mt-8 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-[#111315]">
                  {client.name}
                </h3>
                <p className="mt-3 text-sm font-medium text-[#3A3F47]">
                  {client.scope}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  {client.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRequestSimilarProject(client.name)}
                className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111315] transition-colors hover:text-[#A96B00] whitespace-nowrap"
              >
                Consultar alcance similar
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <div className="flex flex-col justify-between gap-5 border-b border-neutral-200 pb-6 md:flex-row md:items-center">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111315]">
              Cartera completa de clientes y referencias
            </h3>
            <div
              role="group"
              aria-label="Filtrar cartera de proyectos"
              className="flex flex-wrap items-center gap-1.5"
            >
              {PROJECT_FILTERS.map((item) => {
                const active = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap ${
                      active
                        ? 'bg-[#F5A600] text-[#0B0C0E]'
                        : 'text-[#525760] hover:bg-neutral-100 hover:text-[#111315]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={filter} className="divide-y divide-neutral-200">
            {filteredList.map((project, idx) => (
              <div
                key={project.id}
                style={{ animationDelay: `${idx * 30}ms` }}
                className="stagger-item grid grid-cols-1 items-center gap-2 py-4 transition-colors hover:bg-[#FAFAF8] md:grid-cols-12 md:gap-6 md:px-2"
              >
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#A96B00] tabular-nums md:col-span-1">
                  {project.index}
                </span>
                <p className="font-semibold text-[#111315] md:col-span-4">
                  {project.name}
                </p>
                <p className="text-sm text-[#525760] md:col-span-5">
                  {project.scope}
                </p>
                <p className="text-xs text-[#6B7280] md:col-span-2 md:text-right">
                  {project.categoryLabel}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 border-t border-neutral-200 pt-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#A96B00]">Cumplimiento normativo</p>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#111315]">
                Respaldo técnico bajo fiscalización vigente.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#525760]">
                {COMPANY_CONFIG.complianceLead}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
              {REGULATORY_BODIES.map((entity) => (
                <div
                  key={entity.id}
                  className="flex flex-col items-start justify-between border border-neutral-200 bg-white p-6 transition-shadow duration-200 hover:shadow-md"
                >
                  <div className="flex h-14 w-full items-center">
                    <img
                      src={entity.logo}
                      alt={`Logotipo institucional de ${entity.name}`}
                      loading="lazy"
                      className="max-h-12 w-auto max-w-[160px] object-contain"
                    />
                  </div>
                  <p className="mt-5 text-xs leading-relaxed text-[#525760]">
                    {entity.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
