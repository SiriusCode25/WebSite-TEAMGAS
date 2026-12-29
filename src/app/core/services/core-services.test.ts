import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPANY_CONFIG } from '../config/company.config';
import { PRODUCTS_DATA } from '../../features/equipment/data/products.data';
import { PROJECTS_DATA } from '../../features/projects/data/projects.data';
import { filterProducts, filterProjects } from './catalog.service';
import {
  buildQuoteSummary,
  toggleQuoteItem,
  validateQuoteForm,
} from './quote.service';
import { getRouteMeta, getRoutePath, parseRoute } from './router.service';
import { buildProductWhatsAppUrl, buildWhatsAppUrl } from './whatsapp.service';

test('catalog.service filters products by category, search, and spec values', () => {
  const dispensers = filterProducts(PRODUCTS_DATA, 'dispensadores', '');
  assert.equal(dispensers.length, 4);

  const lpg = filterProducts(PRODUCTS_DATA, 'dispensadores', '3000 lpg');
  assert.equal(lpg.length, 1);
  assert.equal(lpg[0]?.id, 'mithra-inno-3000-lpg');

  const italy = filterProducts(PRODUCTS_DATA, 'todos', 'italia');
  assert.equal(italy.length, 4);

  const rs485 = filterProducts(PRODUCTS_DATA, 'todos', 'rs-485');
  assert.ok(rs485.length >= 6);
});

test('catalog.service filters projects accurately', () => {
  assert.equal(filterProjects(PROJECTS_DATA, 'todos').length, 11);
  const maint = filterProjects(PROJECTS_DATA, 'mantenimiento');
  assert.equal(maint.length, 3);
  assert.ok(maint.some((p) => p.id === 'repsol'));
});

test('quote.service toggles items, validates form, and builds WhatsApp summary', () => {
  const list = toggleQuoteItem([], 'maglink-lx');
  assert.deepEqual(list, ['maglink-lx']);
  assert.deepEqual(toggleQuoteItem(list, 'maglink-lx'), []);

  const invalid = validateQuoteForm({
    fullName: '',
    company: '',
    email: 'malo',
    phone: '123',
    area: 'proyectos',
    serviceInterest: 'Consultoría Integral',
    message: 'corto',
  });
  assert.ok(invalid.fullName && invalid.email && invalid.phone && invalid.message);

  const validValues = {
    fullName: 'Ana Pérez',
    company: 'Grifo Central',
    email: 'ana@central.pe',
    phone: '986460981',
    area: 'proyectos' as const,
    serviceInterest: 'Suministro de equipos',
    message: 'Solicito cotización para dos dispensadores GLP.',
  };
  assert.deepEqual(validateQuoteForm(validValues), {});

  const summary = buildQuoteSummary(
    validValues,
    PRODUCTS_DATA.filter((p) => p.id === 'mithra-inno-3000-lpg'),
  );
  assert.match(summary, /Mithra INNO 3000 LPG/);
  assert.match(summary, /MTH-3000LPG/);
  assert.match(summary, /Grifo Central/);
});

test('whatsapp.service targets 51986460981 for both default and product quotes', () => {
  const defaultUrl = buildWhatsAppUrl(COMPANY_CONFIG.whatsappDefaultMessage);
  assert.ok(defaultUrl.startsWith('https://wa.me/51986460981?text='));

  const product = PRODUCTS_DATA[0];
  const productUrl = buildProductWhatsAppUrl(product);
  assert.ok(productUrl.startsWith('https://wa.me/51986460981?text='));
  assert.ok(decodeURIComponent(productUrl).includes(product.code));
});

test('router.service parses paths cleanly with fallback to inicio', () => {
  assert.equal(parseRoute('/'), 'inicio');
  assert.equal(parseRoute('/nosotros'), 'nosotros');
  assert.equal(parseRoute('/servicios/'), 'servicios');
  assert.equal(parseRoute('/EQUIPAMIENTO'), 'equipamiento');
  assert.equal(parseRoute('#/proyectos'), 'proyectos');
  assert.equal(parseRoute('/contacto'), 'contacto');
  assert.equal(parseRoute('/desconocida'), 'inicio');
  assert.equal(getRoutePath('equipamiento'), '/equipamiento');
  assert.match(getRouteMeta('contacto').documentTitle, /Contacto/);
});
