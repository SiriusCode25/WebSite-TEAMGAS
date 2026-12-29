import { useRef, useState, type MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { COMPANY_CONFIG, HERO_PILLARS } from '../../core/config/company.config';
import type { AppRoute } from '../../core/models/domain.models';
import { getRoutePath } from '../../core/services/router.service';

interface HeroSectionProps {
  onNavigate: (route: AppRoute) => void;
  onOpenShowreel: () => void;
}

export function HeroSection({ onNavigate, onOpenShowreel }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleRouteClick = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <section id="inicio" className="relative bg-[#0B0C0E] text-white">
      <div className="relative flex min-h-[min(82vh,640px)] w-full flex-col justify-end overflow-hidden pt-24 lg:min-h-[max(560px,calc(100svh-164px))]">
        <video
          ref={videoRef}
          src={COMPANY_CONFIG.heroVideo}
          poster={COMPANY_CONFIG.heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Video referencial de operaciones e ingeniería de TEAMGAS S.A.C."
          className="ken-burns-ambient absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/55 to-[#0B0C0E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/85 via-[#0B0C0E]/35 to-transparent"
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 420 520"
          fill="none"
          className="pointer-events-none absolute -right-16 bottom-0 hidden h-[82%] w-auto opacity-15 lg:block"
        >
          <path
            d="M235 20C235 20 25 220 25 340C25 440 105 505 215 505C325 505 405 440 405 340C405 268 360 198 308 140C308 140 318 214 270 256C270 256 298 142 235 20Z"
            stroke="white"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-12 sm:px-6 md:px-10 md:pb-14">
          <p className="hero-stagger-1 mb-4 text-sm font-medium tracking-[0.02em] text-[#F5A600]">
            TEAMGAS S.A.C.{' '}
            <span aria-hidden="true" className="mx-1.5 text-white/40">·</span>{' '}
            <span className="whitespace-nowrap">Ingeniería para hidrocarburos en el Perú</span>
          </p>

          <h1 className="hero-stagger-2 max-w-4xl text-[clamp(2.2rem,5vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            Proyectamos, construimos, instalamos y mantenemos su energía.
          </h1>

          <div
            aria-hidden="true"
            className="accent-line-in mt-6 h-[2px] w-20 bg-[#F5A600]"
          />

          <p className="hero-stagger-3 mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
            {COMPANY_CONFIG.subtitle} Más de 15 años desarrollando grifos, estaciones de servicio, gasocentros GLP y GNV, y plantas envasadoras.
          </p>

          <div className="hero-stagger-4 mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9 sm:gap-4">
            <a
              href={getRoutePath('servicios')}
              onClick={(e) => handleRouteClick(e, 'servicios')}
              className="btn-shine group inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#F5A600] px-6 py-3 text-sm font-semibold text-[#0B0C0E] transition-all duration-150 hover:bg-[#DDA000] active:scale-[0.98] whitespace-nowrap"
            >
              Explorar servicios
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={onOpenShowreel}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm border border-white/30 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs transition-all duration-150 hover:border-white/60 hover:bg-white/10 whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current text-[#F5A600]" aria-hidden="true" />
              Ver video corporativo
            </button>

            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pausar video de fondo' : 'Reproducir video de fondo'}
              className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/20 text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* 4-pillar capability strip routing straight to dedicated pages */}
      <div className="relative z-10 border-t border-white/15 bg-[#0F1114]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {HERO_PILLARS.map((pillar, idx) => (
            <a
              key={pillar.id}
              href={getRoutePath(pillar.targetRoute)}
              onClick={(e) => handleRouteClick(e, pillar.targetRoute)}
              style={{ animationDelay: `${260 + idx * 70}ms` }}
              className="stagger-item group relative flex flex-col justify-between overflow-hidden px-5 py-7 transition-colors duration-200 hover:bg-white/[0.05] sm:px-6 md:px-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#F5A600] transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#F5A600] tabular-nums">
                  0{idx + 1}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-white/35 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F5A600]"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-5">
                <h2 className="text-lg font-semibold tracking-[-0.01em] text-white">
                  {pillar.label}
                </h2>
                <p className="mt-1.5 text-sm leading-snug text-white/65">
                  {pillar.detail}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
