import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { APP_ROUTES } from '../../app.routes';
import type { AppRoute } from '../../core/models/domain.models';
import { getRoutePath } from '../../core/services/router.service';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { TeamgasLogo } from './TeamgasLogo';

interface SiteHeaderProps {
  currentRoute: AppRoute;
  quoteCount: number;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ROUTES = APP_ROUTES.filter((r) => r.id !== 'inicio');

export function SiteHeader({ currentRoute, quoteCount, onNavigate }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  const solidHeader = scrolled || mobileOpen;
  const headerTone = solidHeader
    ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200/80 text-[#111315] shadow-[0_1px_16px_rgba(11,12,14,0.07)]'
    : 'bg-gradient-to-b from-black/70 to-transparent border-b border-transparent text-white';

  const ctaLabel = quoteCount > 0 ? `Cotizar (${quoteCount})` : 'Solicitar cotización';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerTone}`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-6 md:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href={getRoutePath('inicio')}
          aria-label="TEAMGAS Inicio"
          className="inline-flex items-center whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03]"
          onClick={(e) => handleLinkClick(e, 'inicio')}
        >
          <TeamgasLogo tone={solidHeader ? 'dark' : 'light'} />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ROUTES.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`group relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  solidHeader
                    ? isActive
                      ? 'text-[#111315]'
                      : 'text-[#3A3F47] hover:text-[#111315]'
                    : isActive
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#F5A600] transition-transform duration-250 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('contacto');
            }}
            className="btn-shine hidden sm:inline-flex items-center justify-center rounded-sm bg-[#F5A600] px-5 py-2.5 text-sm font-semibold text-[#0B0C0E] transition-all duration-150 hover:bg-[#DDA000] active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-sm transition-colors lg:hidden ${
              solidHeader
                ? 'text-[#111315] hover:bg-neutral-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll reading progress hairline (compositor transform only) */}
      <div
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="h-[2px] w-full origin-left bg-[#F5A600] transition-transform duration-75 will-change-transform"
      />

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="mobile-drawer-enter border-t border-neutral-200 bg-white px-5 pb-6 pt-3 text-[#111315] sm:px-6 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-neutral-100">
            {APP_ROUTES.map((item, idx) => {
              const isActive = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className={`stagger-item flex min-h-[48px] items-center justify-between text-base font-medium transition-colors ${
                    isActive
                      ? 'text-[#A96B00]'
                      : 'text-[#111315] hover:text-[#A96B00]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-6 bg-[#F5A600]"
                    />
                  )}
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('contacto');
            }}
            className="btn-shine mt-5 flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#F5A600] px-5 py-3 text-sm font-semibold text-[#0B0C0E] transition-colors hover:bg-[#DDA000]"
          >
            {ctaLabel}
          </button>
        </nav>
      )}
    </header>
  );
}
