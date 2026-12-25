import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  ALL_PROPERTY_TYPES,
  LOCATIONS,
  PROPERTIES,
  type ListingMode,
} from '../data/properties';
import {
  countActiveFilters,
  filterAndSortProperties,
  getBudgetRanges,
  type PropertyFilters,
  type SortOption,
} from '../lib/propertyUtils';
import { PropertyCard } from '../components/PropertyCard';

interface ListingsPageProps {
  mode: ListingMode;
}

export function ListingsPage({ mode }: ListingsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filters: PropertyFilters = useMemo(
    () => ({
      location: searchParams.get('location') ?? '',
      type: searchParams.get('type') ?? '',
      bedrooms: searchParams.get('bedrooms') ?? '',
      budget: searchParams.get('budget') ?? '',
      sort: (searchParams.get('sort') as SortOption) || 'featured',
    }),
    [searchParams]
  );

  // Local draft state for the mobile/tablet bottom filter drawer
  const [draft, setDraft] = useState<PropertyFilters>(filters);

  useEffect(() => {
    setDraft(filters);
  }, [filters]);

  useEffect(() => {
    document.title =
      mode === 'buy'
        ? 'Properties for Sale — Northlane Realty'
        : 'Properties for Rent — Northlane Realty';
  }, [mode]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const budgetRanges = getBudgetRanges(mode);
  const activeCount = countActiveFilters(filters);

  const results = useMemo(
    () => filterAndSortProperties(PROPERTIES, mode, filters),
    [mode, filters]
  );

  function updateParams(next: Partial<PropertyFilters>) {
    const merged: PropertyFilters = { ...filters, ...next };
    const params = new URLSearchParams();
    if (merged.location) params.set('location', merged.location);
    if (merged.type) params.set('type', merged.type);
    if (merged.bedrooms) params.set('bedrooms', merged.bedrooms);
    if (merged.budget) params.set('budget', merged.budget);
    if (merged.sort && merged.sort !== 'featured') params.set('sort', merged.sort);
    setSearchParams(params, { replace: true });
  }

  function resetAll() {
    setSearchParams(new URLSearchParams(), { replace: true });
    setDrawerOpen(false);
  }

  function applyDraft() {
    updateParams(draft);
    setDrawerOpen(false);
  }

  const selectClass =
    'w-full rounded-[12px] border border-[#D9E5F0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#12233D] focus:border-[#1F5A96] focus:outline-none transition-colors';

  const renderFilterFields = (
    values: PropertyFilters,
    onChange: (patch: Partial<PropertyFilters>) => void,
    idPrefix: string
  ) => (
    <>
      <div>
        <label htmlFor={`${idPrefix}-location`} className="block text-xs font-medium text-[#4B5E76] mb-1.5">
          Location
        </label>
        <select
          id={`${idPrefix}-location`}
          value={values.location}
          onChange={(e) => onChange({ location: e.target.value })}
          className={selectClass}
        >
          <option value="">All neighbourhoods</option>
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-type`} className="block text-xs font-medium text-[#4B5E76] mb-1.5">
          Property type
        </label>
        <select
          id={`${idPrefix}-type`}
          value={values.type}
          onChange={(e) => onChange({ type: e.target.value })}
          className={selectClass}
        >
          <option value="">All types</option>
          {ALL_PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-bedrooms`} className="block text-xs font-medium text-[#4B5E76] mb-1.5">
          Bedrooms
        </label>
        <select
          id={`${idPrefix}-bedrooms`}
          value={values.bedrooms}
          onChange={(e) => onChange({ bedrooms: e.target.value })}
          className={selectClass}
        >
          <option value="">Any bedrooms</option>
          <option value="2">2+ bedrooms</option>
          <option value="3">3+ bedrooms</option>
          <option value="4">4+ bedrooms</option>
          <option value="5">5+ bedrooms</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-budget`} className="block text-xs font-medium text-[#4B5E76] mb-1.5">
          Budget
        </label>
        <select
          id={`${idPrefix}-budget`}
          value={values.budget}
          onChange={(e) => onChange({ budget: e.target.value })}
          className={selectClass}
        >
          <option value="">Any budget</option>
          {budgetRanges.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );

  return (
    <div className="page-gutter pt-6 pb-20">
      {/* Page Header */}
      <div className="rounded-[20px] bg-[#EEF4F9] border border-[#D9E5F0] px-6 sm:px-10 py-10 sm:py-12 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-medium text-[#1F5A96]">
              {mode === 'buy' ? 'Sales portfolio' : 'Rental portfolio'}
            </p>
            <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-semibold tracking-tight text-[#12233D] leading-[1.1]">
              {mode === 'buy' ? 'Properties for sale' : 'Properties for rent'}
            </h1>
            <p className="text-base text-[#4B5E76]">
              {mode === 'buy'
                ? 'Explore ready-to-move homes, private villas, commercial floors, and clear-title plots.'
                : 'Find well-maintained apartments, furnished villas, and boutique offices ready to lease.'}
            </p>
          </div>

          <div className="inline-flex self-start md:self-auto rounded-full bg-white border border-[#D9E5F0] p-1">
            <Link
              to="/buy"
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                mode === 'buy' ? 'bg-[#1F5A96] text-white' : 'text-[#4B5E76] hover:text-[#12233D]'
              }`}
            >
              Buy
            </Link>
            <Link
              to="/rent"
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                mode === 'rent' ? 'bg-[#1F5A96] text-white' : 'text-[#4B5E76] hover:text-[#12233D]'
              }`}
            >
              Rent
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop inline filters */}
      <div className="hidden lg:grid grid-cols-[1fr_1fr_1fr_1fr_auto] gap-4 items-end rounded-[16px] bg-white border border-[#D9E5F0] p-5 mb-6">
        {renderFilterFields(filters, updateParams, 'desktop')}
        <button
          type="button"
          onClick={resetAll}
          disabled={activeCount === 0}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D9E5F0] bg-[#EEF4F9] px-5 h-[42px] text-sm font-medium text-[#12233D] hover:bg-[#D9E5F0] transition-colors disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Toolbar: mobile/tablet Filters button + Result count + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setDraft(filters);
              setDrawerOpen(true);
            }}
            className="inline-flex lg:hidden items-center gap-2 rounded-full border border-[#D9E5F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#12233D] hover:border-[#1F5A96] transition-colors"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#1F5A96]" aria-hidden="true" />
            Filters ({activeCount})
          </button>

          <p className="text-sm font-medium text-[#4B5E76] tabular-nums" aria-live="polite">
            <span className="font-semibold text-[#12233D]">{results.length}</span>{' '}
            {results.length === 1 ? 'property' : 'properties'} found
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="sort-listings" className="text-sm text-[#4B5E76] whitespace-nowrap">
            Sort by
          </label>
          <select
            id="sort-listings"
            value={filters.sort}
            onChange={(e) => updateParams({ sort: e.target.value as SortOption })}
            className="rounded-full border border-[#D9E5F0] bg-white px-4 py-2 text-sm font-medium text-[#12233D] focus:border-[#1F5A96] focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="area-desc">Area: Largest first</option>
          </select>
        </div>
      </div>

      {/* Results grid or Empty state */}
      {results.length === 0 ? (
        <div className="rounded-[16px] border border-[#D9E5F0] bg-[#EEF4F9]/60 px-6 py-16 text-center space-y-4">
          <h2 className="text-xl font-semibold text-[#12233D]">No matching properties</h2>
          <p className="text-sm sm:text-base text-[#4B5E76] max-w-md mx-auto">
            Try widening your budget range, clearing the bedroom count, or checking another
            neighbourhood.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-2 rounded-full bg-[#1F5A96] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#184879] transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((property) => (
            <PropertyCard key={property.id} property={property} visible />
          ))}
        </div>
      )}

      {/* Mobile & Tablet bottom drawer for filters */}
      <div
        className="drawer-backdrop fixed inset-0 z-50 bg-[#12233D]/45 lg:hidden"
        data-open={drawerOpen}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Filter properties"
        aria-hidden={!drawerOpen}
        data-open={drawerOpen}
        className="drawer-panel-bottom fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-[24px] bg-white shadow-soft-lg p-6 lg:hidden"
      >
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#EEF4F9]">
          <h2 className="text-lg font-semibold text-[#12233D]">
            Filters ({countActiveFilters(draft)})
          </h2>
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4F9] text-[#12233D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {renderFilterFields(
            draft,
            (patch) => setDraft((prev) => ({ ...prev, ...patch })),
            'drawer'
          )}
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-[#EEF4F9]">
          <button
            type="button"
            onClick={resetAll}
            className="flex-1 rounded-full border border-[#D9E5F0] bg-[#EEF4F9] py-3 text-sm font-semibold text-[#12233D]"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={applyDraft}
            className="flex-1 rounded-full bg-[#1F5A96] py-3 text-sm font-semibold text-white hover:bg-[#184879]"
          >
            Show results
          </button>
        </div>
      </aside>
    </div>
  );
}
