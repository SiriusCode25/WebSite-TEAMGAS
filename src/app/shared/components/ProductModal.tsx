import { useEffect } from 'react';
import { ArrowRight, Check, MessageCircle, Plus, X } from 'lucide-react';
import type { ProductItem } from '../../core/models/domain.models';
import { buildProductWhatsAppUrl } from '../../core/services/whatsapp.service';

interface ProductModalProps {
  product: ProductItem | null;
  isSelected: boolean;
  onClose: () => void;
  onToggleQuote: (id: string) => void;
  onGoToQuote: () => void;
}

export function ProductModal({
  product,
  isSelected,
  onClose,
  onToggleQuote,
  onGoToQuote,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const directWhatsAppUrl = buildProductWhatsAppUrl(product);

  return (
    <div
      className="modal-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-xs sm:items-center sm:p-5 md:p-8"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-panel-in relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-md bg-white text-[#111315] shadow-2xl sm:rounded-sm"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ficha técnica"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-white/95 text-[#111315] shadow-xs transition-colors hover:bg-neutral-100 sm:right-4 sm:top-4 sm:h-11 sm:w-11"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="flex h-64 items-center justify-center border-b border-neutral-200/70 bg-white p-6 sm:h-72 md:col-span-5 md:h-auto md:border-b-0 md:border-r md:p-10">
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="eager"
              className="h-full max-h-[340px] w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7 md:p-7">
            <div>
              <p className="pr-10 text-xs text-[#525760]">
                <span className="font-[family-name:var(--font-mono)] font-medium text-[#A96B00]">
                  {product.code}
                </span>
                <span aria-hidden="true" className="mx-2 text-neutral-300">
                  ·
                </span>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true" className="mx-2 text-neutral-300">
                  ·
                </span>
                <span>{product.origin}</span>
              </p>

              <h3
                id="product-modal-title"
                className="mt-2 text-xl font-bold tracking-[-0.02em] text-[#111315] sm:text-2xl"
              >
                {product.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#525760]">
                {product.summary}
              </p>

              <dl className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 py-2 text-[13px]"
                  >
                    <dt className="text-[#525760]">{spec.label}</dt>
                    <dd className="break-words font-medium text-[#111315] tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-4 space-y-1.5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-[13px] leading-snug text-[#3A3F47]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A96B00]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {product.certifications && product.certifications.length > 0 && (
                <p className="mt-4 text-xs text-[#525760]">
                  <span className="font-medium text-[#111315]">
                    Aprobaciones declaradas:{' '}
                  </span>
                  <span className="font-[family-name:var(--font-mono)]">
                    {product.certifications.join(' · ')}
                  </span>
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-neutral-200 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1FBA59] sm:flex-initial whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
                Cotizar por WhatsApp
              </a>

              <button
                type="button"
                onClick={() => onToggleQuote(product.id)}
                className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#F5A600] text-[#0B0C0E] hover:bg-[#DDA000]'
                    : 'bg-[#111315] text-white hover:bg-[#262A31]'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    En lista
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Sumar a lista
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!isSelected) onToggleQuote(product.id);
                  onClose();
                  onGoToQuote();
                }}
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-sm border border-neutral-300 px-4 py-2.5 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315] whitespace-nowrap"
              >
                Formulario
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
