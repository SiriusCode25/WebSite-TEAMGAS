import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { COMPANY_CONFIG } from '../../core/config/company.config';

interface ResolvedLocation {
  lat: number;
  lng: number;
  name: string;
}

const SEARCH_QUERY = COMPANY_CONFIG.address;
const MAPS_ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

function ChupacaMapCanvas({ address }: { address: string }) {
  const placesLib = useMapsLibrary('places');
  const [location, setLocation] = useState<ResolvedLocation | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (!placesLib || inFlightRef.current) return;
    inFlightRef.current = true;
    let cancelled = false;

    const resolveOffice = async () => {
      try {
        const result = await placesLib.Place.searchByText({
          textQuery: address,
          fields: ['location', 'displayName'],
          maxResultCount: 1,
          language: 'es',
          region: 'PE',
        });

        if (cancelled) return;
        const first = result.places?.[0];
        if (!first?.location) {
          const cityResult = await placesLib.Place.searchByText({
            textQuery: 'Chupaca, Junín, Perú',
            fields: ['location', 'displayName'],
            maxResultCount: 1,
            language: 'es',
            region: 'PE',
          });
          if (cancelled) return;
          const fallbackPlace = cityResult.places?.[0];
          if (!fallbackPlace?.location) {
            setStatus('error');
            return;
          }
          setLocation({
            lat: fallbackPlace.location.lat(),
            lng: fallbackPlace.location.lng(),
            name: `${COMPANY_CONFIG.legalName} — Oficina principal`,
          });
          setStatus('ready');
          return;
        }

        setLocation({
          lat: first.location.lat(),
          lng: first.location.lng(),
          name: `${COMPANY_CONFIG.legalName} — Oficina principal`,
        });
        setStatus('ready');
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err ?? '');
        if (
          msg.includes('429') ||
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('Quota')
        ) {
          window.dispatchEvent(new Event('gmp-quota-exceeded'));
        }
        setStatus('error');
      }
    };

    void resolveOffice();
    return () => {
      cancelled = true;
    };
  }, [placesLib, address]);

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${COMPANY_CONFIG.legalName}, ${address}`,
  )}`;
  const directionsUrl = location
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        `${location.lat},${location.lng}`,
      )}`
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        address,
      )}`;

  if (status === 'loading') {
    return (
      <div className="flex h-[380px] w-full flex-col items-center justify-center bg-[#ECECE8] px-6 text-center md:h-[460px]">
        <MapPin className="h-7 w-7 text-[#A96B00]" aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold text-[#111315]">
          Cargando ubicación en Google Maps…
        </p>
        <p className="mt-1 text-xs text-[#525760]">{address}</p>
      </div>
    );
  }

  if (status === 'error' || !location) {
    return (
      <div className="flex h-[380px] w-full flex-col items-center justify-center bg-[#141619] px-6 text-center text-white md:h-[460px]">
        <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#F5A600] text-[#0B0C0E]">
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-white">
          Oficina principal — TEAMGAS S.A.C.
        </h3>
        <p className="mt-2 max-w-md text-sm text-white/70">{address}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#F5A600] px-5 py-2.5 text-sm font-semibold text-[#0B0C0E] transition-colors hover:bg-[#DDA000]"
          >
            Abrir en Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#F5A600]"
          >
            Cómo llegar
            <Navigation className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[380px] w-full md:h-[460px]">
      <GoogleMap
        defaultCenter={{ lat: location.lat, lng: location.lng }}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={MAPS_ATTRIBUTION_IDS}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl={true}
        className="h-full w-full"
      >
        <AdvancedMarker
          position={{ lat: location.lat, lng: location.lng }}
          title={location.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#F5A600"
            borderColor="#0B0C0E"
            glyphColor="#0B0C0E"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && (
          <InfoWindow
            position={{ lat: location.lat, lng: location.lng }}
            onCloseClick={() => setInfoOpen(false)}
            shouldFocus={false}
          >
            <div className="max-w-[240px] p-1 font-[family-name:var(--font-sans)] text-[#111315]">
              <p className="text-sm font-bold leading-snug text-[#111315]">
                {COMPANY_CONFIG.legalName}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#525760]">
                {address}
              </p>
              <div className="mt-2.5 flex items-center gap-3 text-xs font-semibold">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A96B00] underline underline-offset-2 hover:text-[#111315]"
                >
                  Cómo llegar
                </a>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111315] underline underline-offset-2 hover:text-[#A96B00]"
                >
                  Ver mapa
                </a>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export function TeamgasMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const hasKey = Boolean(apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY');

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${COMPANY_CONFIG.legalName}, ${SEARCH_QUERY}`,
  )}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    SEARCH_QUERY,
  )}`;

  return (
    <section
      aria-labelledby="ubicacion-heading"
      className="bg-white py-16 text-[#111315] lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10">
        <div className="mb-8 flex flex-col justify-between gap-6 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#A96B00]">Ubicación oficial</p>
            <h2
              id="ubicacion-heading"
              className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#111315]"
            >
              Visítanos en Chupaca, Junín.
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#525760]">
              <MapPin className="h-4 w-4 shrink-0 text-[#A96B00]" aria-hidden="true" />
              <span>{SEARCH_QUERY}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#111315] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262A31] whitespace-nowrap"
            >
              <Navigation className="h-4 w-4 text-[#F5A600]" aria-hidden="true" />
              Cómo llegar
            </a>
            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-neutral-300 px-5 py-2.5 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315] whitespace-nowrap"
            >
              Abrir en Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden border border-neutral-200 bg-[#ECECE8]">
          {hasKey ? (
            <APIProvider apiKey={apiKey!} language="es" region="PE">
              <ChupacaMapCanvas address={SEARCH_QUERY} />
            </APIProvider>
          ) : (
            <div className="flex h-[380px] w-full flex-col items-center justify-center bg-[#141619] px-6 text-center text-white md:h-[460px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#F5A600] text-[#0B0C0E]">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold">
                {COMPANY_CONFIG.legalName} — Sede Chupaca
              </h3>
              <p className="mt-2 max-w-md text-sm text-white/70">{SEARCH_QUERY}</p>
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#F5A600] px-5 py-2.5 text-sm font-semibold text-[#0B0C0E] transition-colors hover:bg-[#DDA000]"
              >
                Ver ubicación en Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
