import type { MouseEvent } from 'react';
import { Download, MessageCircle } from 'lucide-react';
import { APP_ROUTES } from '../../app.routes';
import { COMPANY_CONFIG, CONTACT_AREAS } from '../../core/config/company.config';
import type { AppRoute } from '../../core/models/domain.models';
import { buildWhatsAppUrl } from '../../core/services/whatsapp.service';
import { TeamgasLogo } from './TeamgasLogo';

interface SiteFooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  const whatsappUrl = buildWhatsAppUrl(COMPANY_CONFIG.whatsappDefaultMessage);

  return (
    <footer className="bg-[#0B0C0E] text-white">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-6 md:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'inicio')}
              className="inline-flex transition-transform duration-200 hover:scale-[1.02]"
              aria-label="Ir a inicio de TEAMGAS"
            >
              <TeamgasLogo tone="light" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              {COMPANY_CONFIG.tagline}.
            </p>
            <p className="mt-4 font-[family-name:var(--font-mono)] text-xs text-white/45 tabular-nums">
              {COMPANY_CONFIG.legalName} · RUC {COMPANY_CONFIG.ruc}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#F5A600]">Navegación</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {APP_ROUTES.map((route) => (
                <li key={route.id}>
                  <a
                    href={route.path}
                    onClick={(e) => handleLink(e, route.id)}
                    className="transition-colors hover:text-white"
                  >
                    {route.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#F5A600]">Contacto directo</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>{COMPANY_CONFIG.address}</li>
              <li className="font-[family-name:var(--font-mono)] text-xs tabular-nums">
                {COMPANY_CONFIG.phones.join(' | ')}
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#4ADE80] transition-colors hover:text-[#86EFAC]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums">
                    {COMPANY_CONFIG.whatsappDisplay}
                  </span>
                </a>
              </li>
              {CONTACT_AREAS.map((area) => (
                <li key={area.id}>
                  <a
                    href={`mailto:${area.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {area.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#F5A600]">Brochures 2026</h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={COMPANY_CONFIG.brochureCorpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-between gap-3 border border-white/15 px-4 py-2.5 text-sm text-white/85 transition-all duration-200 hover:border-[#F5A600] hover:bg-white/[0.03] hover:text-white"
              >
                <span>Brochure corporativo</span>
                <Download className="h-4 w-4 shrink-0 text-[#F5A600]" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_CONFIG.brochureProductsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-between gap-3 border border-white/15 px-4 py-2.5 text-sm text-white/85 transition-all duration-200 hover:border-[#F5A600] hover:bg-white/[0.03] hover:text-white"
              >
                <span>Catálogo de productos</span>
                <Download className="h-4 w-4 shrink-0 text-[#F5A600]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_CONFIG.legalName} Todos los derechos reservados.</p>
          <p>Chupaca, Junín · Perú</p>
        </div>
      </div>
    </footer>
  );
}
