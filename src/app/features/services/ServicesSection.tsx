import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useReveal } from '../../shared/hooks/useReveal';
import { SERVICES_DATA } from './data/services.data';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
  onNavigateEquipment: () => void;
}

export function ServicesSection({
  onSelectServiceForQuote,
  onNavigateEquipment,
}: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(SERVICES_DATA[0].id);
  const { ref, visible } = useReveal();

  const current =
    SERVICES_DATA.find((s) => s.id === activeId) ?? SERVICES_DATA[0];

  return (
    <section
      id="servicios"
      className="bg-white pb-24 pt-10 text-[#111315] sm:pt-12 lg:pb-28 lg:pt-14"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Interactive architectural chapter tabs */}
        <div
          role="tablist"
          aria-label="Divisiones de servicio TEAMGAS"
          className="flex overflow-x-auto border-b border-neutral-200 no-scrollbar"
        >
          {SERVICES_DATA.map((service) => {
            const isSelected = service.id === current.id;
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(service.id)}
                className={`group relative flex shrink-0 items-baseline gap-2.5 px-4 py-4 text-left transition-colors sm:px-6 whitespace-nowrap ${
                  isSelected
                    ? 'text-[#111315]'
                    : 'text-[#6B7280] hover:text-[#111315]'
                }`}
              >
                <span
                  className={`font-[family-name:var(--font-mono)] text-xs tabular-nums ${
                    isSelected ? 'font-medium text-[#A96B00]' : 'text-neutral-400'
                  }`}
                >
                  {service.index}
                </span>
                <span className="text-sm font-semibold md:text-base">
                  {service.shortTitle}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#F5A600] transition-transform duration-250 ${
                    isSelected
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-50'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Animated service chapter panel */}
        <div
          key={current.id}
          role="tabpanel"
          className="panel-swap mt-10 grid grid-cols-1 items-stretch gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14"
        >
          <div className="relative min-h-[300px] overflow-hidden bg-[#141619] sm:min-h-[360px] lg:col-span-6 lg:min-h-[460px]">
            <img
              src={current.image}
              alt={current.imageAlt}
              className="ken-burns-ambient h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
            />
            <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-white md:bottom-7 md:left-7">
              {current.outcomeLabel}
            </p>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#A96B00] tabular-nums">
                División {current.index}
              </span>
              <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111315]">
                {current.title}
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#3A3F47] md:text-lg">
                {current.tagline}
              </p>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#525760] md:text-base">
                {current.description}
              </p>

              <ul className="mt-7 divide-y divide-neutral-200 border-y border-neutral-200">
                {current.deliverables.map((item, idx) => (
                  <li
                    key={item}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="stagger-item flex items-start gap-3.5 py-4 text-sm text-[#1F2329] md:text-[15px]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#A96B00]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(current.title)}
                className="btn-shine group inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#111315] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#262A31] whitespace-nowrap"
              >
                Cotizar {current.shortTitle.toLowerCase()}
                <ArrowRight
                  className="h-4 w-4 text-[#F5A600] transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={onNavigateEquipment}
                className="inline-flex min-h-[48px] items-center px-3 py-2 text-sm font-medium text-[#525760] underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-[#111315] hover:decoration-[#F5A600] whitespace-nowrap"
              >
                Ver equipos compatibles
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
