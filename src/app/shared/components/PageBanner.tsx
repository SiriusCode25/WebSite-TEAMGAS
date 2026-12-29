import { ArrowLeft } from 'lucide-react';
import type { AppRoute } from '../../core/models/domain.models';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage: string;
  backgroundAlt: string;
  onNavigate: (route: AppRoute) => void;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  backgroundImage,
  backgroundAlt,
  onNavigate,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B0C0E] pb-14 pt-28 text-white sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36">
      <img
        src={backgroundImage}
        alt={backgroundAlt}
        className="ken-burns-ambient absolute inset-0 h-full w-full object-cover object-center opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/75 to-[#0B0C0E]/65"
      />

      {/* Subtle architectural droplet outline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 520"
        fill="none"
        className="pointer-events-none absolute -right-12 -bottom-10 hidden h-[95%] w-auto opacity-[0.07] lg:block"
      >
        <path
          d="M235 20C235 20 25 220 25 340C25 440 105 505 215 505C325 505 405 440 405 340C405 268 360 198 308 140C308 140 318 214 270 256C270 256 298 142 235 20Z"
          stroke="white"
          strokeWidth="1.4"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="hero-stagger-1 group mb-5 inline-flex items-center gap-2 text-xs font-medium text-white/70 transition-colors hover:text-[#F5A600]"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Volver a inicio
        </button>

        <p className="hero-stagger-1 text-sm font-medium text-[#F5A600]">{eyebrow}</p>
        <div
          aria-hidden="true"
          className="accent-line-in mt-3 h-[2px] w-16 bg-[#F5A600]"
        />
        <h1 className="hero-stagger-2 mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
          {title}
        </h1>
        <p className="hero-stagger-3 mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
