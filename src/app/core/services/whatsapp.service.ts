import type { ProductItem } from '../models/domain.models';
import { COMPANY_CONFIG } from '../config/company.config';

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = COMPANY_CONFIG.whatsappNumber,
): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(product: ProductItem): string {
  const message = [
    `¡Hola TEAMGAS! 👋`,
    `Deseo cotizar el siguiente equipo de su catálogo:`,
    `• Equipo: ${product.name}`,
    `• Código: ${product.code}`,
    `• Categoría: ${product.categoryLabel}`,
    `• Procedencia: ${product.origin}`,
    `Quedo atento a la ficha comercial y disponibilidad. ¡Gracias!`,
  ].join('\n');
  return buildWhatsAppUrl(message);
}

/**
 * Triggers opening an external link via an ephemeral anchor click
 * (avoids window.open while honoring direct user gesture).
 */
export function openExternalLink(url: string): void {
  if (typeof document === 'undefined') return;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
