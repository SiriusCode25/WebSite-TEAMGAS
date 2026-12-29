import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY_CONFIG, CONTACT_AREAS } from '../../core/config/company.config';
import type {
  ContactArea,
  QuoteFormErrors,
  QuoteFormValues,
} from '../../core/models/domain.models';
import {
  buildQuoteSummary,
  validateQuoteForm,
} from '../../core/services/quote.service';
import {
  buildWhatsAppUrl,
  openExternalLink,
} from '../../core/services/whatsapp.service';
import { useReveal } from '../../shared/hooks/useReveal';
import { PRODUCTS_DATA } from '../equipment/data/products.data';

interface ContactSectionProps {
  quoteIds: string[];
  onRemoveQuoteItem: (id: string) => void;
  prefilledService: string;
}

const SERVICE_OPTIONS = [
  'Consultoría Integral',
  'Ingeniería y Construcción',
  'Mantenimiento e Instalaciones 24h',
  'Monitoreo Ambiental',
  'Suministro de equipos',
];

export function ContactSection({
  quoteIds,
  onRemoveQuoteItem,
  prefilledService,
}: ContactSectionProps) {
  const { ref, visible } = useReveal();
  const [values, setValues] = useState<QuoteFormValues>({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    area: 'proyectos',
    serviceInterest: prefilledService || SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setValues((prev) => ({ ...prev, serviceInterest: prefilledService }));
    }
  }, [prefilledService]);

  const selectedProducts = PRODUCTS_DATA.filter((p) => quoteIds.includes(p.id));
  const activeArea =
    CONTACT_AREAS.find((a) => a.id === values.area) ?? CONTACT_AREAS[0];

  const handleChange = (field: keyof QuoteFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof QuoteFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleAreaSelect = (areaId: ContactArea['id']) => {
    setValues((prev) => ({ ...prev, area: areaId }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateQuoteForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const summary = buildQuoteSummary(values, selectedProducts);
    const whatsappUrl = buildWhatsAppUrl(summary);
    setSubmittedSummary(summary);
    openExternalLink(whatsappUrl);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const submittedWhatsAppUrl = submittedSummary
    ? buildWhatsAppUrl(submittedSummary)
    : buildWhatsAppUrl(COMPANY_CONFIG.whatsappDefaultMessage);

  return (
    <section
      id="contacto"
      className="bg-[#F5F5F2] py-16 text-[#111315] lg:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-[1360px] px-5 sm:px-6 md:px-10 reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#A96B00]">Contacto</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111315]">
              Hablemos de su próximo proyecto.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#525760]">
              Al enviar su cotización abrimos directamente WhatsApp al{' '}
              <span className="font-semibold text-[#111315] tabular-nums">
                {COMPANY_CONFIG.whatsappDisplay}
              </span>{' '}
              con todos los detalles de su solicitud listos para atención inmediata.
            </p>

            <dl className="mt-9 divide-y divide-neutral-300/70 border-y border-neutral-300/70">
              <div className="flex items-start gap-4 py-5">
                <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#525760]">WhatsApp directo de cotizaciones</dt>
                  <dd className="mt-1">
                    <a
                      href={buildWhatsAppUrl(COMPANY_CONFIG.whatsappDefaultMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-[family-name:var(--font-mono)] text-sm font-semibold text-[#15803D] hover:underline tabular-nums"
                    >
                      {COMPANY_CONFIG.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#A96B00]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#525760]">Central telefónica y proyectos</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-[family-name:var(--font-mono)] text-sm font-medium text-[#111315] tabular-nums">
                    {COMPANY_CONFIG.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#A96B00]"
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#A96B00]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#525760]">Oficina principal</dt>
                  <dd className="mt-1 text-sm font-medium text-[#111315]">
                    {COMPANY_CONFIG.address}
                  </dd>
                  <dd className="mt-0.5 font-[family-name:var(--font-mono)] text-xs text-[#525760] tabular-nums">
                    RUC: {COMPANY_CONFIG.ruc}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#A96B00]" aria-hidden="true" />
                <div className="w-full">
                  <dt className="text-xs font-medium text-[#525760]">Correos por área</dt>
                  <dd className="mt-2 flex flex-col gap-1.5">
                    {CONTACT_AREAS.map((area) => (
                      <a
                        key={area.id}
                        href={`mailto:${area.email}`}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-[#111315] transition-colors hover:text-[#A96B00]"
                      >
                        <span className="font-medium break-all">{area.email}</span>
                        <span className="text-xs text-[#6B7280]">{area.label}</span>
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Quote form redirecting directly to WhatsApp 986460981 */}
          <div className="bg-white p-5 shadow-xs sm:p-8 md:p-10 lg:col-span-7">
            {submittedSummary ? (
              <div className="panel-swap flex h-full flex-col justify-between py-2">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#25D366] text-white">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-[#111315]">
                    ¡Cotización lista para WhatsApp!
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525760]">
                    Redirigimos su solicitud al WhatsApp{' '}
                    <strong className="text-[#111315] tabular-nums">
                      {COMPANY_CONFIG.whatsappDisplay}
                    </strong>
                    . Si la ventana no se abrió automáticamente, pulse el botón verde abajo.
                  </p>

                  <pre className="mt-6 whitespace-pre-wrap break-words border border-neutral-200 bg-[#F5F5F2] p-4 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-[#1F2329] sm:p-5">
                    {submittedSummary}
                  </pre>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1FBA59] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
                    Abrir WhatsApp ahora
                  </a>
                  <a
                    href={`mailto:${activeArea.email}?subject=${encodeURIComponent(
                      `Cotización: ${values.serviceInterest}`,
                    )}&body=${encodeURIComponent(submittedSummary)}`}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#111315] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262A31] whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Enviar por correo
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-neutral-300 px-4 py-2.5 text-sm font-medium text-[#111315] transition-colors hover:border-[#111315] whitespace-nowrap"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    {copied ? 'Copiado' : 'Copiar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="min-h-[46px] px-3 text-sm font-medium text-[#525760] underline underline-offset-4 hover:text-[#111315]"
                  >
                    Editar solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-xl font-bold tracking-[-0.02em] text-[#111315]">
                  Solicitar cotización directa por WhatsApp
                </h3>

                {selectedProducts.length > 0 && (
                  <div className="mt-5 border border-neutral-200 bg-[#FAFAF8] p-4">
                    <p className="text-xs font-medium text-[#525760] tabular-nums">
                      Equipos incluidos en su solicitud ({selectedProducts.length})
                    </p>
                    <ul className="mt-2.5 divide-y divide-neutral-200/80">
                      {selectedProducts.map((prod) => (
                        <li
                          key={prod.id}
                          className="flex items-center justify-between gap-3 py-2 text-sm"
                        >
                          <span className="font-medium text-[#111315]">
                            {prod.name}{' '}
                            <span className="font-[family-name:var(--font-mono)] text-xs text-[#6B7280]">
                              ({prod.code})
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveQuoteItem(prod.id)}
                            aria-label={`Quitar ${prod.name} de la cotización`}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-neutral-400 hover:bg-neutral-200 hover:text-[#111315]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <fieldset className="mt-6">
                  <legend className="text-xs font-medium text-[#525760]">
                    Área destinataria
                  </legend>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {CONTACT_AREAS.map((area) => {
                      const active = values.area === area.id;
                      return (
                        <button
                          key={area.id}
                          type="button"
                          onClick={() => handleAreaSelect(area.id)}
                          aria-pressed={active}
                          className={`min-h-[42px] rounded-sm border px-2 py-2 text-xs font-semibold transition-all duration-150 sm:px-3 sm:text-sm ${
                            active
                              ? 'border-[#111315] bg-[#111315] text-white'
                              : 'border-neutral-300 bg-white text-[#525760] hover:border-[#111315] hover:text-[#111315]'
                          }`}
                        >
                          {area.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-medium text-[#3A3F47]"
                    >
                      Nombre y apellido *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Ej. Carlos Mendoza"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`mt-1.5 min-h-[44px] w-full rounded-sm border bg-white px-3.5 text-sm text-[#111315] focus:outline-none ${
                        errors.fullName
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-neutral-300 focus:border-[#111315]'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-company"
                      className="block text-xs font-medium text-[#3A3F47]"
                    >
                      Empresa o razón social
                    </label>
                    <input
                      id="quote-company"
                      type="text"
                      value={values.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Ej. Inversiones S.A.C."
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-neutral-300 bg-white px-3.5 text-sm text-[#111315] focus:border-[#111315] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-medium text-[#3A3F47]"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="correo@empresa.pe"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-1.5 min-h-[44px] w-full rounded-sm border bg-white px-3.5 text-sm text-[#111315] focus:outline-none ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-neutral-300 focus:border-[#111315]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-medium text-[#3A3F47]"
                    >
                      Teléfono o WhatsApp *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+51 986 460 981"
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-1.5 min-h-[44px] w-full rounded-sm border bg-white px-3.5 text-sm text-[#111315] tabular-nums focus:outline-none ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-neutral-300 focus:border-[#111315]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="quote-service"
                    className="block text-xs font-medium text-[#3A3F47]"
                  >
                    Servicio o requerimiento principal
                  </label>
                  <select
                    id="quote-service"
                    value={values.serviceInterest}
                    onChange={(e) => handleChange('serviceInterest', e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-neutral-300 bg-white px-3.5 text-sm text-[#111315] focus:border-[#111315] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                    {!SERVICE_OPTIONS.includes(values.serviceInterest) && (
                      <option value={values.serviceInterest}>
                        {values.serviceInterest}
                      </option>
                    )}
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="quote-message"
                    className="block text-xs font-medium text-[#3A3F47]"
                  >
                    Detalle del proyecto *
                  </label>
                  <textarea
                    id="quote-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Indique ubicación, tipo de estación (líquidos, GLP, GNV o planta envasadora) y plazo estimado."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 w-full rounded-sm border bg-white px-3.5 py-3 text-sm text-[#111315] focus:outline-none ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-neutral-300 focus:border-[#111315]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#6B7280] tabular-nums">
                    Envío directo a WhatsApp:{' '}
                    <span className="font-semibold text-[#111315]">
                      {COMPANY_CONFIG.whatsappDisplay}
                    </span>
                  </p>
                  <button
                    type="submit"
                    className="btn-shine inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#25D366] px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1FBA59] active:scale-[0.98] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
                    Enviar cotización por WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
