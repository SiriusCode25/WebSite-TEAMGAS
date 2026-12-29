import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COMPANY_CONFIG,
  DIFFERENTIATORS,
  INSTITUTIONAL_VALUES,
} from '../../core/config/company.config';
import { useCountUp, useReveal } from '../../shared/hooks/useReveal';

export function AboutSection() {
  const { ref: introRef, visible: introVisible } = useReveal();
  const { ref: whyRef, visible: whyVisible } = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);
  const years = useCountUp(COMPANY_CONFIG.yearsExperience, introVisible, 1000);

  const activeItem = DIFFERENTIATORS[activeIndex] ?? DIFFERENTIATORS[0];

  return (
    <section id="nosotros" className="bg-white text-[#111315]">
      <div
        ref={introRef}
        className={`mx-auto max-w-[1360px] px-5 py-20 sm:px-6 md:px-10 lg:py-28 reveal ${
          introVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#A96B00]">Quiénes somos</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111315]">
              Más de una década impulsando el sector hidrocarburos.
            </h2>

            <div className="mt-10 border-t border-neutral-200 pt-8">
              <div className="flex items-baseline gap-3">
                <span className="font-[family-name:var(--font-display)] text-[clamp(3.25rem,6vw,5.25rem)] font-bold leading-none tracking-[-0.04em] text-[#111315] tabular-nums">
                  +{years}
                </span>
                <span className="text-base font-semibold leading-tight text-[#A96B00]">
                  años de{' '}
                  <br />
                  experiencia
                </span>
              </div>
              <p className="mt-3 max-w-xs text-sm text-[#525760]">
                Ejecutando proyectos técnicos con seguridad, cumplimiento normativo y cobertura en todo el Perú.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div>
              <p className="text-xl font-medium leading-relaxed text-[#111315] md:text-2xl">
                {COMPANY_CONFIG.aboutLead}
              </p>
              <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#525760]">
                {COMPANY_CONFIG.aboutBody}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-neutral-200 pt-8 sm:grid-cols-3">
              {INSTITUTIONAL_VALUES.map((val, idx) => (
                <div key={val.id} className="flex flex-col gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#A96B00] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-semibold leading-snug text-[#111315]">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525760]">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F5F5F2] py-20 lg:py-28">
        <div
          ref={whyRef}
          className={`mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 reveal ${
            whyVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col justify-between gap-6 border-b border-neutral-300/80 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#A96B00]">Por qué elegirnos</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.3vw,2.8rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111315]">
                Un solo aliado para todo el ciclo de su proyecto.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#525760] md:text-base">
              {COMPANY_CONFIG.whyLead}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-between divide-y divide-neutral-300/70 lg:col-span-6">
              {DIFFERENTIATORS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-start gap-5 py-6 text-left transition-all duration-200 sm:gap-6 ${
                      isActive
                        ? 'text-[#111315]'
                        : 'text-[#525760] hover:text-[#111315]'
                    }`}
                  >
                    <span
                      className={`mt-1 font-[family-name:var(--font-mono)] text-xs tabular-nums transition-colors ${
                        isActive ? 'font-medium text-[#A96B00]' : 'text-neutral-400'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-lg font-semibold tracking-[-0.01em] md:text-xl">
                          {item.title}
                        </h3>
                        <ArrowRight
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? 'translate-x-1 text-[#A96B00]'
                              : 'text-neutral-300 group-hover:translate-x-0.5 group-hover:text-neutral-500'
                          }`}
                        />
                      </div>
                      <p
                        className={`mt-2 text-sm leading-relaxed transition-colors ${
                          isActive ? 'text-[#3A3F47]' : 'text-[#6B7280]'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="relative min-h-[320px] overflow-hidden bg-[#141619] sm:min-h-[380px] lg:col-span-6 lg:min-h-full">
              {DIFFERENTIATORS.map((item, idx) => (
                <img
                  key={item.index}
                  src={item.image}
                  alt={item.imageAlt}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ${
                    idx === activeIndex
                      ? 'scale-100 opacity-100'
                      : 'pointer-events-none scale-105 opacity-0'
                  }`}
                />
              ))}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
                <p className="font-[family-name:var(--font-mono)] text-xs text-[#F5A600] tabular-nums">
                  Etapa {activeItem.index} de 04
                </p>
                <p className="mt-1.5 max-w-md text-lg font-semibold leading-snug">
                  {activeItem.title}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-10 border-t border-neutral-300/70 pt-6 text-sm text-[#525760]">
            Alcance operativo complementario: {COMPANY_CONFIG.whySummary}
          </p>
        </div>
      </div>
    </section>
  );
}
