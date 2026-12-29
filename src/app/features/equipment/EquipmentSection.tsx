import { useMemo, useState } from 'react';
import {
  Check,
  MessageCircle,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  ProductCategory,
  ProductItem,
} from '../../core/models/domain.models';
import { filterProducts } from '../../core/services/catalog.service';
import {
  buildProductWhatsAppUrl,
  buildWhatsAppUrl,
} from '../../core/services/whatsapp.service';
import { PRODUCT_CATEGORIES, PRODUCTS_DATA } from './data/products.data';

interface EquipmentSectionProps {
  quoteIds: string[];
  onToggleQuote: (id: string) => void;
  onInspectProduct: (product: ProductItem) => void;
  onNavigateQuote: () => void;
}

export function EquipmentSection({
  quoteIds,
  onToggleQuote,
  onInspectProduct,
  onNavigateQuote,
}: EquipmentSectionProps) {
  const [category, setCategory] = useState<'todos' | ProductCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(
    () => filterProducts(PRODUCTS_DATA, category, searchQuery),
    [category, searchQuery],
  );

  const selectedProducts = useMemo(
    () => PRODUCTS_DATA.filter((p) => quoteIds.includes(p.id)),
    [quoteIds],
  );

  const listWhatsAppUrl = useMemo(() => {
    const names = selectedProducts
      .map((p) => `• ${p.name} (${p.code})`)
      .join('\n');
    return buildWhatsAppUrl(
      `¡Hola TEAMGAS! Deseo cotizar los siguientes equipos:\n${names}\nQuedo atento a su propuesta comercial. ¡Gracias!`,
    );
  }, [selectedProducts]);

  return (
    <section
      id="equipamiento"
      className="bg-[#F5F5F2] pb-24 pt-10 text-[#111315] sm:pt-12 lg:pb-28 lg:pt-14"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10">
        {/* Responsive filter toolbar */}
        <div className="flex flex-col gap-4 border-y border-neutral-300/80 py-4 md:flex-row md:items-center md:justify-between md:py-5">
          <div
            role="group"
            aria-label="Filtrar equipos por categoría"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-medium transition-all duration-150 sm:px-4 sm:text-sm whitespace-nowrap ${
                    active
                      ? 'bg-[#111315] text-white shadow-xs'
                      : 'text-[#525760] hover:bg-neutral-200/80 hover:text-[#111315]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            />
            <label htmlFor="equipment-search" className="sr-only">
              Buscar equipo por nombre, código o procedencia
            </label>
            <input
              id="equipment-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar modelo, código o país..."
              className="min-h-[42px] w-full rounded-sm border border-neutral-300 bg-white pl-10 pr-9 text-sm text-[#111315] placeholder:text-neutral-400 transition-colors focus:border-[#111315] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm text-neutral-400 hover:text-[#111315]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Result count & quick WhatsApp quote bar when items selected */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-[#525760] tabular-nums">
            Mostrando {filtered.length} de {PRODUCTS_DATA.length} equipos certificados
          </p>

          {quoteIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={onNavigateQuote}
                className="font-semibold text-[#A96B00] underline underline-offset-4 transition-colors hover:text-[#111315] tabular-nums"
              >
                Completar formulario ({quoteIds.length})
              </button>
              <a
                href={listWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm bg-[#25D366] px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#1FBA59] whitespace-nowrap"
              >
                <MessageCircle className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Enviar lista por WhatsApp
              </a>
            </div>
          )}
        </div>

        {/* Adjustable, orderly responsive Product Grid */}
        {filtered.length === 0 ? (
          <div className="panel-swap mt-8 border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
            <SlidersHorizontal
              className="mx-auto h-6 w-6 text-neutral-400"
              aria-hidden="true"
            />
            <p className="mt-3 text-base font-semibold text-[#111315]">
              No se encontraron equipos para &quot;{searchQuery}&quot;
            </p>
            <p className="mt-1 text-sm text-[#525760]">
              Pruebe con otro término como &quot;Mithra&quot;, &quot;GLP&quot;, &quot;Italia&quot; o &quot;QD6330&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('todos');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-sm bg-[#111315] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#262A31]"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div
            key={`${category}-${searchQuery.trim().toLowerCase()}`}
            className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3"
          >
            {filtered.map((item, idx) => {
              const selected = quoteIds.includes(item.id);
              const quickWaUrl = buildProductWhatsAppUrl(item);
              const topSpecs = item.specs.slice(0, 3);

              return (
                <article
                  key={item.id}
                  style={{ animationDelay: `${Math.min(idx, 8) * 55}ms` }}
                  className="stagger-item group flex h-full flex-col overflow-hidden border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_16px_38px_rgba(11,12,14,0.08)]"
                >
                  {/* Full unclipped studio image well — adjusts cleanly on every screen */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(item)}
                    aria-label={`Ver ficha técnica completa de ${item.name}`}
                    className="relative flex h-60 w-full shrink-0 items-center justify-center overflow-hidden border-b border-neutral-200/70 bg-white p-5 sm:h-64 sm:p-6"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full max-h-full w-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                  </button>

                  {/* Full structured product details */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525760]">
                        <span className="font-[family-name:var(--font-mono)] font-medium text-[#A96B00]">
                          {item.code}
                        </span>
                        <span className="text-[#525760]">
                          {item.brand}
                          <span aria-hidden="true" className="mx-1.5 text-neutral-300">
                            ·
                          </span>
                          {item.origin}
                        </span>
                      </div>

                      <h2 className="mt-2.5 text-lg font-bold leading-snug tracking-[-0.015em] text-[#111315] sm:text-[1.18rem]">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(item)}
                          className="text-left transition-colors hover:text-[#A96B00]"
                        >
                          {item.name}
                        </button>
                      </h2>

                      <p className="mt-1 text-xs font-medium text-[#6B7280]">
                        {item.categoryLabel}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#4B515A]">
                        {item.summary}
                      </p>

                      {/* Orderly responsive technical specs visible directly on card */}
                      <dl className="mt-4 divide-y divide-neutral-100 border-y border-neutral-200/80 text-xs">
                        {topSpecs.map((spec) => (
                          <div
                            key={spec.label}
                            className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2 py-2"
                          >
                            <dt className="text-[#6B7280]">{spec.label}</dt>
                            <dd className="break-words text-right font-medium text-[#111315] tabular-nums">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {item.certifications && item.certifications.length > 0 && (
                        <p className="mt-3 text-[11px] text-[#525760]">
                          <span className="font-medium text-[#111315]">Normas: </span>
                          <span className="font-[family-name:var(--font-mono)]">
                            {item.certifications.join(' · ')}
                          </span>
                        </p>
                      )}
                    </div>

                    {/* Responsive action footer — wraps gracefully on narrow phones */}
                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-4">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(item)}
                        className="min-h-[40px] flex-1 rounded-sm border border-neutral-300 px-3 py-2 text-xs font-semibold text-[#111315] transition-colors hover:border-[#111315] hover:bg-neutral-50 whitespace-nowrap"
                      >
                        Ver ficha
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleQuote(item.id)}
                        aria-pressed={selected}
                        className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-sm px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          selected
                            ? 'bg-[#F5A600] text-[#0B0C0E] hover:bg-[#DDA000]'
                            : 'bg-[#111315] text-white hover:bg-[#262A31]'
                        }`}
                      >
                        {selected ? (
                          <>
                            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            Agregado
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            Cotizar
                          </>
                        )}
                      </button>

                      <a
                        href={quickWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Cotizar ${item.name} por WhatsApp`}
                        title="Cotizar directo por WhatsApp"
                        className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-sm bg-[#25D366] text-white transition-all duration-150 hover:scale-105 hover:bg-[#1FBA59]"
                      >
                        <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
