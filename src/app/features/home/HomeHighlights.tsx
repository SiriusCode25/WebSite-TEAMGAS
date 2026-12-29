import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG, VIDEO_REELS } from '../../core/config/company.config';
import type { AppRoute } from '../../core/models/domain.models';
import { buildWhatsAppUrl } from '../../core/services/whatsapp.service';
import { useCountUp, useReveal } from '../../shared/hooks/useReveal';
import { PROJECTS_DATA } from '../projects/data/projects.data';

interface HomeHighlightsProps {
  onNavigate: (route: AppRoute) => void;
}

const PORTAL_CARDS: Array<{
  route: AppRoute;
  index: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  cta: string;
}> = [
  {
    route: 'servicios',
    index: '01',
    label: 'Especialidades',
    title: 'Servicios integrales llave en mano',
    description:
      'Consultoría OSINERGMIN, obras civiles, fabricación de tanques, mantenimiento 24h y monitoreo ambiental.',
    image: '/assets/teamgas/photos/engineer_blueprint_sky.jpg',
    imageAlt: 'Ingeniero de TEAMGAS revisando planos en planta de hidrocarburos',
    cta: 'Explorar servicios',
  },
  {
    route: 'equipamiento',
    index: '02',
    label: 'Catálogo técnico',
    title: 'Equipos certificados para estaciones',
    description:
      'Dispensadores Mithra (líquidos y GLP), consola MagLink LX, sondas magnetostrictivas, bombas y detectores de gas.',
    image: '/assets/teamgas/photos/maintenance_pump_night.jpg',
    imageAlt: 'Técnico de TEAMGAS operando bomba y equipamiento industrial',
    cta: 'Ver equipamiento',
  },
  {
    route: 'proyectos',
    index: '03',
    label: 'Trayectoria',
    title: 'Empresas que confían en nosotros',
    description:
      'Proyectos ejecutados para PRIMAX, REPSOL, ZETA GAS, PETROPERÚ, Shatu Barrios y estaciones a nivel nacional.',
    image: '/assets/teamgas/photos/tank_crane_install.jpg',
    imageAlt: 'Izaje e instalación de tanque industrial de GLP por cuadrilla TEAMGAS',
    cta: 'Ver proyectos',
  },
];

export function HomeHighlights({ onNavigate }: HomeHighlightsProps) {
  const portalReveal = useReveal();
  const metricsReveal = useReveal();
  const years = useCountUp(COMPANY_CONFIG.yearsExperience, metricsReveal.visible, 1100);
  const clientNames = PROJECTS_DATA.map((c) => c.name);
  const marqueeItems = [...clientNames, ...clientNames];
  const directWaUrl = buildWhatsAppUrl(COMPANY_CONFIG.whatsappDefaultMessage);

  return (
    <>
      {/* Continuous partner marquee strip */}
      <div className="marquee-wrapper overflow-hidden border-b border-neutral-200 bg-[#F5F5F2] py-5">
        <div className="marquee-track items-center gap-12 px-6">
          {marqueeItems.map((name, idx) => (
            <span
              key={`${name}-${idx}`}
              className="flex items-center gap-12 text-xs font-semibold tracking-[0.08em] text-[#525760] uppercase whitespace-nowrap"
            >
              <span>{name}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#F5A600]" />
            </span>
          ))}
        </div>
      </div>

      {/* Editorial metrics intro */}
      <section className="bg-white py-20 text-[#111315] lg:py-28">
        <div
          ref={metricsReveal.ref}
          className={`mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 reveal ${
            metricsReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 items-end gap-10 border-b border-neutral-200 pb-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#A96B00]">Un solo aliado estratégico</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111315]">
                Cubrimos todo el ciclo de vida de su estación o planta.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#525760]">
                {COMPANY_CONFIG.aboutBody}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('nosotros')}
                className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#111315] underline decoration-[#F5A600] decoration-2 underline-offset-6 transition-colors hover:text-[#A96B00]"
              >
                Conoce nuestra historia y videos
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-8 pt-10 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-neutral-200">
            <div className="pr-4 sm:pr-6">
              <p className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-[#111315] tabular-nums md:text-5xl">
                +{years}
              </p>
              <p className="mt-2 text-xs text-[#525760] md:text-sm">
                Años en el sector hidrocarburos
              </p>
            </div>
            <div className="border-l border-neutral-200 pl-4 sm:pl-6 lg:px-6">
              <p className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-[#111315] tabular-nums md:text-5xl">
                24h
              </p>
              <p className="mt-2 text-xs text-[#525760] md:text-sm">
                Soporte y mantenimiento técnico
              </p>
            </div>
            <div className="pr-4 sm:pr-6 lg:border-l lg:border-neutral-200 lg:px-6">
              <p className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-[#111315] tabular-nums md:text-5xl">
                10
              </p>
              <p className="mt-2 text-xs text-[#525760] md:text-sm">
                Equipos certificados en catálogo
              </p>
            </div>
            <div className="border-l border-neutral-200 pl-4 sm:pl-6">
              <p className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-[#111315] tabular-nums md:text-5xl">
                11+
              </p>
              <p className="mt-2 text-xs text-[#525760] md:text-sm">
                Empresas líderes atendidas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-card dedicated-page portal grid */}
      <section className="bg-[#F5F5F2] py-20 text-[#111315] lg:py-28">
        <div
          ref={portalReveal.ref}
          className={`mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 reveal ${
            portalReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="mb-10 sm:mb-12">
            <p className="text-sm font-medium text-[#A96B00]">Recorrido modular</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111315]">
              Explora cada área en su propia sección.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PORTAL_CARDS.map((card, idx) => (
              <button
                key={card.route}
                type="button"
                onClick={() => onNavigate(card.route)}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="group flex flex-col overflow-hidden bg-white text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0C0E]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/65 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#F5A600] tabular-nums">
                    {card.index} · {card.label}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                  <div>
                    <h3 className="text-xl font-bold leading-snug tracking-[-0.02em] text-[#111315] transition-colors group-hover:text-[#A96B00]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525760]">
                      {card.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#111315]">
                    {card.cta}
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A96B00] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Atmospheric direct WhatsApp & quote CTA band (zero chatbot) */}
      <section className="relative overflow-hidden bg-[#0B0C0E] py-20 text-white lg:py-24">
        <img
          src={VIDEO_REELS[0].poster}
          alt="Equipo TEAMGAS en planta de hidrocarburos"
          loading="lazy"
          className="ken-burns-ambient absolute inset-0 h-full w-full object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E] via-[#0B0C0E]/90 to-[#0B0C0E]/70"
        />
        <div className="relative z-10 mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 px-5 sm:px-6 md:px-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F5A600]">Atención directa</p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
              ¿Listo para cotizar su próximo proyecto o equipamiento?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Envíenos su requerimiento directamente por WhatsApp al {COMPANY_CONFIG.whatsappDisplay} o visítenos en nuestra oficina principal de Chupaca, Junín.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1FBA59] active:scale-[0.98] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
              Escribir por WhatsApp
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-white/25 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#F5A600] whitespace-nowrap"
            >
              Ubicación y cotización
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
