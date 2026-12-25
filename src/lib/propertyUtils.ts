import type { ListingMode, Property, PropertyType } from '../data/properties';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc';

export interface PropertyFilters {
  location: string;
  type: string;
  bedrooms: string;
  budget: string;
  sort: SortOption;
}

export interface BudgetRange {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const BUY_BUDGET_RANGES: BudgetRange[] = [
  { id: 'under-1.5cr', label: 'Under ₹1.5 Cr', min: 0, max: 15000000 },
  { id: '1.5cr-2.5cr', label: '₹1.5 – 2.5 Cr', min: 15000000, max: 25000000 },
  { id: '2.5cr-4cr', label: '₹2.5 – 4 Cr', min: 25000000, max: 40000000 },
  { id: 'above-4cr', label: 'Above ₹4 Cr', min: 40000000, max: Number.POSITIVE_INFINITY },
];

export const RENT_BUDGET_RANGES: BudgetRange[] = [
  { id: 'under-60k', label: 'Under ₹60,000 / mo', min: 0, max: 60000 },
  { id: '60k-100k', label: '₹60k – ₹1L / mo', min: 60000, max: 100000 },
  { id: '100k-180k', label: '₹1L – ₹1.8L / mo', min: 100000, max: 180000 },
  { id: 'above-180k', label: 'Above ₹1.8L / mo', min: 180000, max: Number.POSITIVE_INFINITY },
];

export function getBudgetRanges(mode: ListingMode): BudgetRange[] {
  return mode === 'buy' ? BUY_BUDGET_RANGES : RENT_BUDGET_RANGES;
}

export function buildPexelsSrcSet(url: string, widths: number[] = [640, 1024, 1600]): string {
  const hasWidth = /([?&])w=\d+/.test(url);
  return widths
    .map((w) => {
      const updated = hasWidth
        ? url.replace(/([?&])w=\d+/, `$1w=${w}`)
        : `${url}${url.includes('?') ? '&' : '?'}w=${w}`;
      return `${updated} ${w}w`;
    })
    .join(', ');
}

export function formatPrice(price: number, mode: ListingMode): string {
  if (mode === 'rent') {
    return `₹${new Intl.NumberFormat('en-IN').format(Math.round(price))} / mo`;
  }
  if (price >= 10000000) {
    const crores = price / 10000000;
    const formatted = Number.isInteger(crores) ? crores.toFixed(0) : crores.toFixed(2).replace(/0$/, '');
    return `₹${formatted} Cr`;
  }
  if (price >= 100000) {
    const lakhs = price / 100000;
    return `₹${lakhs.toFixed(1).replace(/\.0$/, '')} L`;
  }
  return `₹${new Intl.NumberFormat('en-IN').format(Math.round(price))}`;
}

export function formatCurrencyExact(amount: number): string {
  return `₹${new Intl.NumberFormat('en-IN').format(Math.round(amount))}`;
}

export function formatArea(sqFt: number): string {
  return `${new Intl.NumberFormat('en-IN').format(sqFt)} sq ft`;
}

export function formatBedrooms(property: Pick<Property, 'bedrooms' | 'type'>): string {
  if (property.type === 'Plot') return 'Land plot';
  if (property.type === 'Commercial') return 'Office suite';
  return `${property.bedrooms} Bed`;
}

export function countActiveFilters(filters: Pick<PropertyFilters, 'location' | 'type' | 'bedrooms' | 'budget'>): number {
  let count = 0;
  if (filters.location) count += 1;
  if (filters.type) count += 1;
  if (filters.bedrooms) count += 1;
  if (filters.budget) count += 1;
  return count;
}

export function filterAndSortProperties(
  properties: Property[],
  mode: ListingMode,
  filters: PropertyFilters
): Property[] {
  const budgetRanges = getBudgetRanges(mode);
  const selectedRange = budgetRanges.find((r) => r.id === filters.budget);

  const filtered = properties.filter((item) => {
    if (item.mode !== mode) return false;
    if (filters.location && item.location !== filters.location) return false;
    if (filters.type && item.type !== (filters.type as PropertyType)) return false;

    if (filters.bedrooms) {
      const minBeds = Number(filters.bedrooms);
      if (Number.isFinite(minBeds) && minBeds > 0 && item.bedrooms < minBeds) {
        return false;
      }
    }

    if (selectedRange) {
      if (item.price < selectedRange.min || item.price > selectedRange.max) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'area-desc':
      sorted.sort((a, b) => b.areaSqFt - a.areaSqFt);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.id.localeCompare(b.id));
      break;
  }
  return sorted;
}

export interface EmiResult {
  loanAmount: number;
  monthlyEmi: number;
  totalInterest: number;
  totalPayable: number;
}

export function calculateEmi(
  propertyPrice: number,
  downPaymentPercent: number,
  annualRatePercent: number,
  tenureYears: number
): EmiResult {
  const safePrice = Math.max(0, Number.isFinite(propertyPrice) ? propertyPrice : 0);
  const clampedDown = Math.min(90, Math.max(0, Number.isFinite(downPaymentPercent) ? downPaymentPercent : 0));
  const safeRate = Math.max(0, Number.isFinite(annualRatePercent) ? annualRatePercent : 0);
  const safeYears = Math.max(1, Number.isFinite(tenureYears) ? tenureYears : 1);

  const loanAmount = safePrice * (1 - clampedDown / 100);
  const months = Math.round(safeYears * 12);

  if (loanAmount === 0) {
    return { loanAmount: 0, monthlyEmi: 0, totalInterest: 0, totalPayable: 0 };
  }

  if (safeRate === 0) {
    const monthlyEmi = loanAmount / months;
    return {
      loanAmount,
      monthlyEmi,
      totalInterest: 0,
      totalPayable: loanAmount,
    };
  }

  const monthlyRate = safeRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyEmi = (loanAmount * monthlyRate * factor) / (factor - 1);
  const totalPayable = monthlyEmi * months;
  const totalInterest = totalPayable - loanAmount;

  return {
    loanAmount,
    monthlyEmi,
    totalInterest,
    totalPayable,
  };
}

export interface InquiryFormInput {
  name: string;
  email: string;
  phone: string;
  message?: string;
  address?: string;
  botcheck?: string;
}

export interface InquiryValidationOptions {
  requireMessage?: boolean;
  requireAddress?: boolean;
}

export type InquiryFieldErrors = Partial<Record<'name' | 'email' | 'phone' | 'message' | 'address' | 'botcheck', string>>;

export function validateInquiryForm(
  input: InquiryFormInput,
  options: InquiryValidationOptions = {}
): InquiryFieldErrors {
  const errors: InquiryFieldErrors = {};

  if (input.botcheck && input.botcheck.trim().length > 0) {
    errors.botcheck = 'Spam check triggered.';
    return errors;
  }

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (!input.phone.trim() || phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (options.requireMessage && (!input.message || input.message.trim().length < 8)) {
    errors.message = 'Please add a short note about what you need.';
  }

  if (options.requireAddress && (!input.address || input.address.trim().length < 5)) {
    errors.address = 'Please enter the property locality or address.';
  }

  return errors;
}
