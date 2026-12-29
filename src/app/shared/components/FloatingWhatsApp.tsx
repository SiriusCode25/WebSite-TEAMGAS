import { MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../../core/config/company.config';
import { buildWhatsAppUrl } from '../../core/services/whatsapp.service';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(COMPANY_CONFIG.whatsappDefaultMessage);

  return (
    <div className="group fixed bottom-5 right-4 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6">
      <span
        aria-hidden="true"
        className="pointer-events-none hidden translate-x-2 rounded-sm bg-[#0B0C0E] px-3.5 py-2 text-xs font-medium text-white opacity-0 shadow-xl transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 md:inline-block whitespace-nowrap"
      >
        Escríbenos por WhatsApp · {COMPANY_CONFIG.whatsappDisplay}
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Escribir por WhatsApp a TEAMGAS al ${COMPANY_CONFIG.whatsappDisplay}`}
        className="wa-ripple relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-200 hover:scale-105 hover:bg-[#1FBA59] active:scale-95"
      >
        <MessageCircle className="h-6 w-6 fill-current" aria-hidden="true" />
      </a>
    </div>
  );
}
