import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home as HomeIcon, MapPin, Search, Wallet } from 'lucide-react';
import {
  ALL_PROPERTY_TYPES,
  ASSETS,
  LOCATIONS,
  PROPERTIES,
  type ListingMode,
} from '../../data/properties';
import { formatArea, formatPrice, getBudgetRanges } from '../../lib/propertyUtils';
import { ResponsiveImage } from '../ResponsiveImage';

export function HeroSection() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<ListingMode>('buy');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [budget, setBudget] = useState('');

  const leftCard = PROPERTIES[0]; // Cedar Courtyard Villa
  const rightCard = PROPERTIES[1]; // Banyan Park Residence
  const budgetRanges = getBudgetRanges(mode);

  function handleModeChange(nextMode: ListingMode) {
    setMode(nextMode);
    setBudget(''); // reset budget when switching Buy/Rent scales
  }

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (type) params.set('type', type);
    if (budget) params.set('budget', budget);
    const qs = params.toString();
    navigate(`/${mode}${qs ? `?${qs}` : ''}`);
  }

  return (
    <section className="page-gutter pt-2 pb-16 lg:pb-24">
      <div className="relative">
        {/* Soft sky gradient rounded hero surface */}
        <div className="hero-sky-bg relative rounded-[24px] overflow-hidden px-5 sm:px-10 lg:px-14 pt-8 sm:pt-10 lg:pt-11 pb-28 sm:pb-24 lg:pb-24">
          {/* Centred headline & supporting copy */}
          <div className="mx-auto max-w-3xl text-center space-y-3.5 relative z-10">
            <h1 className="text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold tracking-tight text-[#12233D] leading-[1.08]">
              Modern homes, presented with clarity
            </h1>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-[#12233D]/80 leading-relaxed">
              Curated apartments, villas, commercial spaces, and residential plots across the city’s
              most sought-after neighbourhoods.
            </p>
          </div>

          {/* Large hero_main image flanked by one gently drifting card per side (hidden on mobile) */}
          <div className="relative mx-auto mt-6 sm:mt-8 max-w-5xl">
            <div className="relative overflow-hidden rounded-[16px] shadow-soft-lg aspect-[16/9] sm:aspect-[21/9] lg:h-[320px] lg:aspect-auto w-full bg-[#DCECF8]">
              <ResponsiveImage
                src={ASSETS.hero_main}
                alt="Modern glass residence with sunlit terrace and landscaped garden"
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 90vw, 1120px"
                widths={[800, 1400, 2000, 2400]}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Left floating property card — hidden on mobile */}
            <Link
              to={`/property/${leftCard.slug}`}
              className="hidden md:flex flex-col float-drift-left absolute -left-4 lg:-left-10 bottom-5 w-48 lg:w-56 rounded-[16px] bg-white p-2 shadow-soft-lg border border-[#D9E5F0] z-20 hover:shadow-card-hover transition-shadow"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#EEF4F9]">
                <ResponsiveImage
                  src={leftCard.image}
                  alt={leftCard.title}
                  sizes="240px"
                  widths={[480, 720]}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pt-2 px-1 pb-0.5 space-y-0.5">
                <p className="text-sm font-semibold text-[#12233D] truncate">{leftCard.title}</p>
                <p className="text-xs text-[#4B5E76] flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 text-[#1F5A96] shrink-0" aria-hidden="true" />
                  {leftCard.location} · {formatArea(leftCard.areaSqFt)}
                </p>
                <p className="text-sm font-semibold text-[#1F5A96] tabular-nums pt-0.5">
                  {formatPrice(leftCard.price, leftCard.mode)}
                </p>
              </div>
            </Link>

            {/* Right floating property card — hidden on mobile */}
            <Link
              to={`/property/${rightCard.slug}`}
              className="hidden md:flex flex-col float-drift-right absolute -right-4 lg:-right-10 top-5 w-48 lg:w-56 rounded-[16px] bg-white p-2 shadow-soft-lg border border-[#D9E5F0] z-20 hover:shadow-card-hover transition-shadow"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#EEF4F9]">
                <ResponsiveImage
                  src={rightCard.image}
                  alt={rightCard.title}
                  sizes="240px"
                  widths={[480, 720]}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pt-2 px-1 pb-0.5 space-y-0.5">
                <p className="text-sm font-semibold text-[#12233D] truncate">{rightCard.title}</p>
                <p className="text-xs text-[#4B5E76] flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 text-[#1F5A96] shrink-0" aria-hidden="true" />
                  {rightCard.location} · {rightCard.bedrooms} Bed
                </p>
                <p className="text-sm font-semibold text-[#1F5A96] tabular-nums pt-0.5">
                  {formatPrice(rightCard.price, rightCard.mode)}
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Overlapping search panel anchored cleanly across the bottom edge */}
        <form
          onSubmit={handleSearch}
          aria-label="Search properties"
          className="relative z-30 mx-auto -mt-20 sm:-mt-16 max-w-5xl rounded-[16px] bg-white border border-[#D9E5F0] shadow-soft-lg p-4 sm:p-5"
        >
          {/* Mode segmented toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-[#EEF4F9]">
            <div
              role="group"
              aria-label="Listing mode"
              className="inline-flex rounded-full bg-[#EEF4F9] p-1"
            >
              <button
                type="button"
                aria-pressed={mode === 'buy'}
                onClick={() => handleModeChange('buy')}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all whitespace-nowrap ${
                  mode === 'buy'
                    ? 'bg-[#12233D] text-white shadow-xs'
                    : 'text-[#4B5E76] hover:text-[#12233D]'
                }`}
              >
                Buy
              </button>
              <button
                type="button"
                aria-pressed={mode === 'rent'}
                onClick={() => handleModeChange('rent')}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-all whitespace-nowrap ${
                  mode === 'rent'
                    ? 'bg-[#12233D] text-white shadow-xs'
                    : 'text-[#4B5E76] hover:text-[#12233D]'
                }`}
              >
                Rent
              </button>
            </div>
            <p className="text-xs text-[#4B5E76]">
              Showing curated {mode === 'buy' ? 'purchase' : 'rental'} listings across Bengaluru
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] gap-4 items-end">
            <div>
              <label
                htmlFor="hero-location"
                className="flex items-center gap-1.5 text-xs font-medium text-[#4B5E76] mb-1.5"
              >
                <MapPin className="h-3.5 w-3.5 text-[#1F5A96]" aria-hidden="true" />
                Location
              </label>
              <select
                id="hero-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-[12px] border border-[#D9E5F0] bg-[#EEF4F9]/50 px-3.5 py-2.5 text-sm font-medium text-[#12233D] focus:border-[#1F5A96] focus:bg-white focus:outline-none transition-colors"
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
              <label
                htmlFor="hero-type"
                className="flex items-center gap-1.5 text-xs font-medium text-[#4B5E76] mb-1.5"
              >
                <HomeIcon className="h-3.5 w-3.5 text-[#1F5A96]" aria-hidden="true" />
                Property type
              </label>
              <select
                id="hero-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-[12px] border border-[#D9E5F0] bg-[#EEF4F9]/50 px-3.5 py-2.5 text-sm font-medium text-[#12233D] focus:border-[#1F5A96] focus:bg-white focus:outline-none transition-colors"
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
              <label
                htmlFor="hero-budget"
                className="flex items-center gap-1.5 text-xs font-medium text-[#4B5E76] mb-1.5"
              >
                <Wallet className="h-3.5 w-3.5 text-[#1F5A96]" aria-hidden="true" />
                Budget
              </label>
              <select
                id="hero-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-[12px] border border-[#D9E5F0] bg-[#EEF4F9]/50 px-3.5 py-2.5 text-sm font-medium text-[#12233D] focus:border-[#1F5A96] focus:bg-white focus:outline-none transition-colors"
              >
                <option value="">Any budget</option>
                {budgetRanges.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F5A96] px-7 py-2.5 h-[42px] text-sm font-semibold text-white hover:bg-[#184879] transition-colors whitespace-nowrap"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              Search homes
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
