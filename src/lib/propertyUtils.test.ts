import test from 'node:test';
import assert from 'node:assert/strict';
import { PROPERTIES } from '../data/properties';
import {
  buildPexelsSrcSet,
  calculateEmi,
  countActiveFilters,
  filterAndSortProperties,
  formatPrice,
  validateInquiryForm,
} from './propertyUtils';

test('buildPexelsSrcSet replaces w= query parameter cleanly', () => {
  const src = 'https://images.pexels.com/photos/8134750/pexels-photo-8134750.jpeg?auto=compress&cs=tinysrgb&w=2400';
  const result = buildPexelsSrcSet(src, [640, 1280]);
  assert.equal(
    result,
    'https://images.pexels.com/photos/8134750/pexels-photo-8134750.jpeg?auto=compress&cs=tinysrgb&w=640 640w, https://images.pexels.com/photos/8134750/pexels-photo-8134750.jpeg?auto=compress&cs=tinysrgb&w=1280 1280w'
  );
});

test('formatPrice formats buy crores and monthly rent correctly', () => {
  assert.equal(formatPrice(38500000, 'buy'), '₹3.85 Cr');
  assert.equal(formatPrice(46000000, 'buy'), '₹4.6 Cr');
  assert.equal(formatPrice(20000000, 'buy'), '₹2 Cr');
  assert.equal(formatPrice(78000, 'rent'), '₹78,000 / mo');
});

test('filterAndSortProperties filters by mode, location, type, bedrooms, budget and sorts', () => {
  const allBuy = filterAndSortProperties(PROPERTIES, 'buy', {
    location: '',
    type: '',
    bedrooms: '',
    budget: '',
    sort: 'featured',
  });
  assert.equal(allBuy.length, 6);
  assert.ok(allBuy.every((p) => p.mode === 'buy'));

  const whitefieldVillas = filterAndSortProperties(PROPERTIES, 'buy', {
    location: 'Whitefield',
    type: 'Villa',
    bedrooms: '4',
    budget: '2.5cr-4cr',
    sort: 'price-asc',
  });
  assert.equal(whitefieldVillas.length, 1);
  assert.equal(whitefieldVillas[0].slug, 'cedar-courtyard-villa');

  const rentSortedAsc = filterAndSortProperties(PROPERTIES, 'rent', {
    location: '',
    type: '',
    bedrooms: '',
    budget: '',
    sort: 'price-asc',
  });
  assert.equal(rentSortedAsc.length, 6);
  assert.ok(rentSortedAsc[0].price <= rentSortedAsc[rentSortedAsc.length - 1].price);

  const empty = filterAndSortProperties(PROPERTIES, 'rent', {
    location: 'Hebbal',
    type: 'Commercial',
    bedrooms: '4',
    budget: 'under-60k',
    sort: 'featured',
  });
  assert.equal(empty.length, 0);
});

test('countActiveFilters returns accurate filter count excluding sort', () => {
  assert.equal(countActiveFilters({ location: '', type: '', bedrooms: '', budget: '' }), 0);
  assert.equal(countActiveFilters({ location: 'Indiranagar', type: 'Villa', bedrooms: '', budget: 'under-60k' }), 3);
});

test('calculateEmi computes accurate loan, monthly EMI, and handles 0% rate', () => {
  const zeroInterest = calculateEmi(12000000, 20, 0, 10);
  assert.equal(zeroInterest.loanAmount, 9600000);
  assert.equal(zeroInterest.totalInterest, 0);
  assert.equal(Math.round(zeroInterest.monthlyEmi), 80000);

  const standard = calculateEmi(10000000, 20, 8.5, 20);
  assert.equal(standard.loanAmount, 8000000);
  // Standard formula: 80L at 8.5% for 240 months ~ ₹69,426
  assert.ok(standard.monthlyEmi > 69000 && standard.monthlyEmi < 69900);
  assert.ok(standard.totalPayable > standard.loanAmount);
  assert.equal(Math.round(standard.totalInterest), Math.round(standard.totalPayable - standard.loanAmount));
});

test('validateInquiryForm catches missing fields, bad email/phone, and honeypot', () => {
  const emptyErrors = validateInquiryForm(
    { name: '', email: 'invalid', phone: '123', message: '', address: '' },
    { requireMessage: true, requireAddress: true }
  );
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.message);
  assert.ok(emptyErrors.address);

  const botErrors = validateInquiryForm({
    name: 'Test User',
    email: 'test@example.com',
    phone: '+91 9876543210',
    botcheck: 'spam-filled',
  });
  assert.ok(botErrors.botcheck);

  const validErrors = validateInquiryForm({
    name: 'Asha Rao',
    email: 'asha@example.com',
    phone: '+91 98765 43210',
    message: 'Interested in a morning viewing.',
  });
  assert.deepEqual(validErrors, {});
});
