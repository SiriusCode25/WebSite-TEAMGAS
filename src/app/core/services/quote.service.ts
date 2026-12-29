import type {
  ProductItem,
  QuoteFormErrors,
  QuoteFormValues,
} from '../models/domain.models';
import { CONTACT_AREAS } from '../config/company.config';

export function toggleQuoteItem(currentIds: string[], targetId: string): string[] {
  if (currentIds.includes(targetId)) {
    return currentIds.filter((id) => id !== targetId);
  }
  return [...currentIds, targetId];
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Ingrese su nombre y apellido.';
  }

  const email = values.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = 'Ingrese un correo electrónico válido.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Ingrese un teléfono de contacto válido.';
  }

  if (values.message.trim().length < 10) {
    errors.message =
      'Describa brevemente su proyecto o requerimiento (mín. 10 caracteres).';
  }

  return errors;
}

export function buildQuoteSummary(
  values: QuoteFormValues,
  selectedProducts: ProductItem[],
): string {
  const areaLabel =
    CONTACT_AREAS.find((a) => a.id === values.area)?.label ?? 'Proyectos';

  const lines: string[] = [
    `¡Hola TEAMGAS! Solicito una cotización:`,
    ``,
    `• Área: ${areaLabel}`,
    `• Nombre: ${values.fullName.trim()}`,
  ];

  if (values.company.trim()) {
    lines.push(`• Empresa: ${values.company.trim()}`);
  }
  lines.push(`• Correo: ${values.email.trim()}`);
  lines.push(`• Teléfono: ${values.phone.trim()}`);
  if (values.serviceInterest) {
    lines.push(`• Servicio: ${values.serviceInterest}`);
  }
  if (selectedProducts.length > 0) {
    lines.push(
      `• Equipos (${selectedProducts.length}): ${selectedProducts
        .map((p) => `${p.name} (${p.code})`)
        .join(', ')}`,
    );
  }
  lines.push(`• Detalle: ${values.message.trim()}`);

  return lines.join('\n');
}
