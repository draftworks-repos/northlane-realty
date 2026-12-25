import { useEffect } from 'react';
import { ASSETS } from '../data/properties';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { Web3Form } from '../components/Web3Form';

const SELL_POINTS = [
  {
    number: '01',
    title: 'Grounded price guidance',
    description:
      'We compare recent registered sales and live competing listings so your asking price attracts real interest from week one.',
  },
  {
    number: '02',
    title: 'Clean visual presentation',
    description:
      'Thoughtful photography, clear floor notes, and honest descriptions help buyers decide before stepping through the door.',
  },
  {
    number: '03',
    title: 'Qualified viewings & closing',
    description:
      'We schedule focused tours with vetted buyers, share prompt feedback, and coordinate paperwork smoothly to handover.',
  },
];

export function SellPage() {
  useEffect(() => {
    document.title = 'Sell Your Property — Northlane Realty';
  }, []);

  return (
    <div className="page-gutter pt-6 pb-20 space-y-14">
      {/* Header banner */}
      <div className="relative overflow-hidden rounded-[20px] min-h-[280px] sm:min-h-[320px] flex items-center bg-[#12233D]">
        <ResponsiveImage
          src={ASSETS.sell_bg}
          alt="Contemporary residential architecture prepared for sale"
          priority
          sizes="(max-width: 767px) 100vw, 94vw"
          widths={[800, 1400, 2000, 2400]}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12233D]/90 via-[#12233D]/70 to-[#12233D]/35"
        />
        <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl space-y-3 text-white">
          <p className="text-sm font-medium text-[#A9CFEA]">Sell with Northlane Realty</p>
          <h1 className="text-[clamp(2rem,3.6vw,3.2rem)] font-semibold tracking-tight leading-[1.1]">
            Request a property valuation
          </h1>
          <p className="text-base text-[#EEF4F9]/90 leading-relaxed">
            Share a few details about your apartment, villa, office, or plot. Our advisors will
            prepare a clear indicative range and selling plan.
          </p>
        </div>
      </div>

      {/* Main split: Process left, Valuation form right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#12233D] leading-tight">
              A calm, transparent way to sell
            </h2>
            <p className="text-base text-[#4B5E76] leading-relaxed">
              No overstated promises or noisy open houses—just careful pricing, strong presentation,
              and steady updates.
            </p>
          </div>

          <div className="space-y-4">
            {SELL_POINTS.map((point) => (
              <div
                key={point.number}
                className="rounded-[16px] bg-[#EEF4F9]/75 border border-[#D9E5F0] p-6"
              >
                <p className="text-sm font-semibold text-[#1F5A96] tabular-nums mb-1.5">
                  {point.number}
                </p>
                <h3 className="text-lg font-semibold text-[#12233D] mb-1.5">{point.title}</h3>
                <p className="text-sm text-[#4B5E76] leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[16px] bg-white border border-[#D9E5F0] shadow-soft p-6 sm:p-8 lg:p-10 space-y-5">
            <div>
              <h2 className="text-2xl font-semibold text-[#12233D]">Property details</h2>
              <p className="text-sm text-[#4B5E76] mt-1">
                We respond within one business day with an indicative valuation band.
              </p>
            </div>
            <Web3Form
              variant="valuation"
              subject="New property valuation request — Northlane Realty"
              submitLabel="Request valuation"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
