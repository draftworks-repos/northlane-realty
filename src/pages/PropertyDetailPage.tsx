import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  Car,
  Check,
  Compass,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import {
  calculateEmi,
  formatArea,
  formatCurrencyExact,
  formatPrice,
} from '../lib/propertyUtils';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { PropertyCard } from '../components/PropertyCard';
import { Web3Form } from '../components/Web3Form';

export function PropertyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const property = useMemo(() => PROPERTIES.find((p) => p.slug === slug), [slug]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [enquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);

  // EMI calculator state (sales only)
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRatePct, setInterestRatePct] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  useEffect(() => {
    setActiveImageIdx(0);
    setEnquiryDrawerOpen(false);
    document.title = property
      ? `${property.title} — Northlane Realty`
      : 'Property Not Found — Northlane Realty';
  }, [property]);

  useEffect(() => {
    if (!enquiryDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEnquiryDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enquiryDrawerOpen]);

  const emi = useMemo(() => {
    if (!property || property.mode !== 'buy') return null;
    return calculateEmi(property.price, downPaymentPct, interestRatePct, tenureYears);
  }, [property, downPaymentPct, interestRatePct, tenureYears]);

  if (!property) {
    return (
      <div className="page-gutter py-24 text-center space-y-5">
        <h1 className="text-3xl font-semibold text-[#12233D]">Property not found</h1>
        <p className="text-[#4B5E76] max-w-md mx-auto">
          This listing may have been moved or is no longer active in our sample catalogue.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            to="/buy"
            className="rounded-full bg-[#1F5A96] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#184879] transition-colors"
          >
            Browse properties for sale
          </Link>
          <Link
            to="/rent"
            className="rounded-full border border-[#D9E5F0] bg-white px-6 py-2.5 text-sm font-semibold text-[#12233D] hover:bg-[#EEF4F9] transition-colors"
          >
            Browse rentals
          </Link>
        </div>
      </div>
    );
  }

  const related = PROPERTIES.filter((p) => p.mode === property.mode && p.id !== property.id).slice(
    0,
    3
  );
  const gallery = property.gallery.length > 0 ? property.gallery : [property.image];
  const currentImage = gallery[Math.min(activeImageIdx, gallery.length - 1)];

  const keyFacts = [
    { icon: BedDouble, label: 'Bedrooms', value: property.bedrooms > 0 ? `${property.bedrooms} Bed` : property.type },
    { icon: Bath, label: 'Bathrooms', value: property.bathrooms > 0 ? `${property.bathrooms} Bath` : '—' },
    { icon: Maximize2, label: 'Area', value: formatArea(property.areaSqFt) },
    { icon: Car, label: 'Parking', value: property.parking > 0 ? `${property.parking} Covered` : 'Open' },
    { icon: Compass, label: 'Facing', value: property.facing },
    { icon: Calendar, label: 'Possession', value: property.possession },
  ];

  return (
    <div className="page-gutter pt-6 pb-28 lg:pb-20">
      {/* Breadcrumb back link */}
      <div className="mb-5">
        <Link
          to={`/${property.mode}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#1F5A96] hover:text-[#184879] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to {property.mode === 'buy' ? 'properties for sale' : 'rentals'}
        </Link>
      </div>

      {/* Main split layout: Content left, Sticky enquiry card right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-8 space-y-10">
          {/* Header summary */}
          <div className="space-y-2.5">
            <p className="text-sm font-medium text-[#1F5A96]">
              {property.mode === 'buy' ? 'For sale' : 'For rent'} · {property.type} · {property.status}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold tracking-tight text-[#12233D] leading-tight">
                  {property.title}
                </h1>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-base text-[#4B5E76]">
                  <MapPin className="h-4 w-4 text-[#1F5A96]" aria-hidden="true" />
                  {property.location}, {property.city}
                </p>
              </div>
              <p className="text-3xl font-semibold text-[#12233D] tabular-nums whitespace-nowrap">
                {formatPrice(property.price, property.mode)}
              </p>
            </div>
          </div>

          {/* Interactive photo gallery */}
          <div className="space-y-3">
            <div className="overflow-hidden rounded-[16px] bg-[#EEF4F9] aspect-[16/10]">
              <ResponsiveImage
                src={currentImage}
                alt={`${property.title} — photo ${activeImageIdx + 1}`}
                priority
                sizes="(max-width: 1023px) 100vw, 66vw"
                widths={[800, 1280, 1600]}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-4 gap-3" role="tablist" aria-label="Property gallery">
              {gallery.map((imgUrl, idx) => {
                const isSelected = idx === activeImageIdx;
                return (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View photo ${idx + 1}`}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative overflow-hidden rounded-[12px] aspect-[4/3] bg-[#EEF4F9] border-2 transition-all ${
                      isSelected ? 'border-[#1F5A96] opacity-100' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ResponsiveImage
                      src={imgUrl}
                      alt={`${property.title} thumbnail ${idx + 1}`}
                      sizes="220px"
                      widths={[400, 640]}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Key facts grid */}
          <section className="rounded-[16px] bg-[#EEF4F9]/75 border border-[#D9E5F0] p-6">
            <h2 className="text-lg font-semibold text-[#12233D] mb-4">Key facts</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {keyFacts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.label} className="space-y-1">
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5E76]">
                      <Icon className="h-3.5 w-3.5 text-[#1F5A96]" aria-hidden="true" />
                      {fact.label}
                    </p>
                    <p className="text-base font-semibold text-[#12233D] tabular-nums">{fact.value}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Description */}
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-[#12233D]">About this property</h2>
            <p className="text-base text-[#4B5E76] leading-relaxed">{property.description}</p>
            <p className="text-sm text-[#4B5E76]/90">
              Built in {property.yearBuilt} · Listing reference {property.id.toUpperCase()} (sample listing)
            </p>
          </section>

          {/* Amenities */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#12233D]">Amenities &amp; highlights</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {property.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-center gap-2.5 rounded-[12px] border border-[#D9E5F0] bg-white px-4 py-3 text-sm font-medium text-[#12233D]"
                >
                  <Check className="h-4 w-4 text-[#1F5A96] shrink-0" aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* EMI Calculator — SALES ONLY */}
          {property.mode === 'buy' && emi && (
            <section
              aria-labelledby="emi-heading"
              className="rounded-[16px] border border-[#D9E5F0] bg-[#EEF4F9]/60 p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-1">
                <h2 id="emi-heading" className="text-2xl font-semibold text-[#12233D]">
                  Estimated monthly EMI
                </h2>
                <p className="text-sm text-[#4B5E76]">
                  Illustrative repayment estimate for purchase planning. Actual lender rates vary.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="emi-downpayment" className="font-medium text-[#12233D]">
                        Down payment
                      </label>
                      <span className="font-semibold text-[#1F5A96] tabular-nums">
                        {downPaymentPct}% ({formatPrice((property.price * downPaymentPct) / 100, 'buy')})
                      </span>
                    </div>
                    <input
                      id="emi-downpayment"
                      type="range"
                      min={10}
                      max={60}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="w-full accent-[#1F5A96]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="emi-rate" className="font-medium text-[#12233D]">
                        Interest rate (per year)
                      </label>
                      <span className="font-semibold text-[#1F5A96] tabular-nums">
                        {interestRatePct.toFixed(1)}%
                      </span>
                    </div>
                    <input
                      id="emi-rate"
                      type="range"
                      min={6.5}
                      max={12}
                      step={0.1}
                      value={interestRatePct}
                      onChange={(e) => setInterestRatePct(Number(e.target.value))}
                      className="w-full accent-[#1F5A96]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="emi-tenure" className="font-medium text-[#12233D]">
                        Loan tenure
                      </label>
                      <span className="font-semibold text-[#1F5A96] tabular-nums">
                        {tenureYears} years
                      </span>
                    </div>
                    <input
                      id="emi-tenure"
                      type="range"
                      min={5}
                      max={30}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="w-full accent-[#1F5A96]"
                    />
                  </div>
                </div>

                <div className="md:col-span-5 rounded-[16px] bg-white border border-[#D9E5F0] p-6 space-y-4">
                  <div>
                    <p className="text-xs font-medium text-[#4B5E76]">Estimated monthly payment</p>
                    <p className="text-3xl font-semibold text-[#1F5A96] tabular-nums mt-1">
                      {formatCurrencyExact(emi.monthlyEmi)}
                    </p>
                  </div>
                  <div className="space-y-2 pt-3 border-t border-[#EEF4F9] text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#4B5E76]">Loan amount</span>
                      <span className="font-semibold text-[#12233D] tabular-nums">
                        {formatPrice(emi.loanAmount, 'buy')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#4B5E76]">Total interest</span>
                      <span className="font-semibold text-[#12233D] tabular-nums">
                        {formatPrice(emi.totalInterest, 'buy')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#4B5E76]">Total payable</span>
                      <span className="font-semibold text-[#12233D] tabular-nums">
                        {formatPrice(emi.totalPayable, 'buy')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>

        {/* Sticky enquiry card on desktop */}
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-[16px] bg-white border border-[#D9E5F0] shadow-soft p-6 space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-[#12233D]">Enquire about this home</h2>
              <p className="text-sm text-[#4B5E76] mt-1">
                Schedule a viewing or ask for floor details and documentation.
              </p>
            </div>
            <Web3Form
              variant="enquiry"
              subject={`Enquiry: ${property.title}`}
              submitLabel="Send enquiry"
              propertyTitle={property.title}
              defaultMessage={`Hi, I would like to arrange a visit for ${property.title} in ${property.location}.`}
              compact
            />
          </div>
        </aside>
      </div>

      {/* Related properties */}
      <section className="mt-16 pt-12 border-t border-[#EEF4F9]">
        <h2 className="text-2xl font-semibold text-[#12233D] mb-6">
          More properties for {property.mode === 'buy' ? 'sale' : 'rent'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((item) => (
            <PropertyCard key={item.id} property={item} visible />
          ))}
        </div>
      </section>

      {/* Bottom "Enquire" bar on small screens */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#D9E5F0] px-4 py-3 shadow-soft-lg">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#4B5E76] truncate">{property.title}</p>
            <p className="text-lg font-semibold text-[#12233D] tabular-nums leading-tight">
              {formatPrice(property.price, property.mode)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEnquiryDrawerOpen(true)}
            className="rounded-full bg-[#1F5A96] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#184879] whitespace-nowrap shrink-0"
          >
            Enquire
          </button>
        </div>
      </div>

      {/* Mobile / tablet enquiry bottom drawer */}
      <div
        className="drawer-backdrop fixed inset-0 z-50 bg-[#12233D]/45 lg:hidden"
        data-open={enquiryDrawerOpen}
        aria-hidden={!enquiryDrawerOpen}
        onClick={() => setEnquiryDrawerOpen(false)}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Enquire about this property"
        aria-hidden={!enquiryDrawerOpen}
        data-open={enquiryDrawerOpen}
        className="drawer-panel-bottom fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-[24px] bg-white shadow-soft-lg p-6 lg:hidden"
      >
        <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-[#EEF4F9]">
          <div>
            <h2 className="text-lg font-semibold text-[#12233D]">Enquire about this home</h2>
            <p className="text-xs text-[#4B5E76]">{property.title}</p>
          </div>
          <button
            type="button"
            aria-label="Close enquiry drawer"
            onClick={() => setEnquiryDrawerOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4F9] text-[#12233D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <Web3Form
          variant="enquiry"
          subject={`Enquiry: ${property.title}`}
          submitLabel="Send enquiry"
          propertyTitle={property.title}
          defaultMessage={`Hi, I would like to arrange a visit for ${property.title} in ${property.location}.`}
          compact
        />
      </aside>
    </div>
  );
}
