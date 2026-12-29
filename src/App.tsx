import { useCallback, useEffect, useState } from 'react';
import type { AppRoute, ProductItem } from './app/core/models/domain.models';
import { toggleQuoteItem } from './app/core/services/quote.service';
import {
  getRouteMeta,
  getRoutePath,
  parseRoute,
} from './app/core/services/router.service';
import { AboutPage } from './app/features/about/AboutPage';
import { ContactPage } from './app/features/contact/ContactPage';
import { EquipmentPage } from './app/features/equipment/EquipmentPage';
import { HomePage } from './app/features/home/HomePage';
import { ProjectsPage } from './app/features/projects/ProjectsPage';
import { ServicesPage } from './app/features/services/ServicesPage';
import { FloatingWhatsApp } from './app/shared/components/FloatingWhatsApp';
import { ProductModal } from './app/shared/components/ProductModal';
import { SiteFooter } from './app/shared/components/SiteFooter';
import { SiteHeader } from './app/shared/components/SiteHeader';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname || window.location.hash),
  );
  const [quoteIds, setQuoteIds] = useState<string[]>([]);
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(
    null,
  );
  const [prefilledService, setPrefilledService] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = getRouteMeta(route).documentTitle;
  }, [route]);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const navigate = useCallback((target: AppRoute, scrollTargetId?: string) => {
    const nextPath = getRoutePath(target);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ route: target }, '', nextPath);
    }
    setRoute(target);

    if (scrollTargetId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 140);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleQuote = useCallback((productId: string) => {
    setQuoteIds((prev) => toggleQuoteItem(prev, productId));
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceTitle: string) => {
      setPrefilledService(serviceTitle);
      navigate('contacto');
    },
    [navigate],
  );

  const handleRequestSimilarProject = useCallback(
    (projectName: string) => {
      setPrefilledService(`Proyecto similar a ${projectName}`);
      navigate('contacto');
    },
    [navigate],
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111315]">
      {/* Animated route transition sweep bar */}
      <div
        key={`sweep-${route}`}
        aria-hidden="true"
        className="route-sweep pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-[#F5A600]"
      />

      {mapsQuotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-[60] border-b border-amber-300 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-950"
        >
          El límite gratuito de Google Maps se ha alcanzado temporalmente. Consulta los detalles sobre cuotas en{' '}
          <a
            href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            la documentación de Google Maps
          </a>
          .
        </div>
      )}

      <SiteHeader
        currentRoute={route}
        quoteCount={quoteIds.length}
        onNavigate={(next) => navigate(next)}
      />

      <main key={route} className="page-enter flex-1">
        {route === 'inicio' && <HomePage onNavigate={navigate} />}
        {route === 'nosotros' && <AboutPage onNavigate={navigate} />}
        {route === 'servicios' && (
          <ServicesPage
            onSelectServiceForQuote={handleSelectServiceForQuote}
            onNavigate={navigate}
          />
        )}
        {route === 'equipamiento' && (
          <EquipmentPage
            quoteIds={quoteIds}
            onToggleQuote={handleToggleQuote}
            onInspectProduct={setInspectedProduct}
            onNavigate={navigate}
          />
        )}
        {route === 'proyectos' && (
          <ProjectsPage
            onRequestSimilarProject={handleRequestSimilarProject}
            onNavigate={navigate}
          />
        )}
        {route === 'contacto' && (
          <ContactPage
            quoteIds={quoteIds}
            onRemoveQuoteItem={handleToggleQuote}
            prefilledService={prefilledService}
            onNavigate={navigate}
          />
        )}
      </main>

      <SiteFooter onNavigate={(next) => navigate(next)} />

      <FloatingWhatsApp />

      <ProductModal
        product={inspectedProduct}
        isSelected={
          inspectedProduct ? quoteIds.includes(inspectedProduct.id) : false
        }
        onClose={() => setInspectedProduct(null)}
        onToggleQuote={handleToggleQuote}
        onGoToQuote={() => navigate('contacto')}
      />
    </div>
  );
}
