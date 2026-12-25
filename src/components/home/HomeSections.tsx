import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown, Star } from 'lucide-react';
import {
  ASSETS,
  CLIENT_STORIES,
  FAQ_ITEMS,
  HOW_WE_HELP_STEPS,
  PROPERTIES,
  PROPERTY_TYPES,
  SAMPLE_FACTS,
  type ListingMode,
  type SampleFact,
} from '../../data/properties';
import { useCountUp, useReveal } from '../../hooks/useReveal';
import { PropertyCard } from '../PropertyCard';
import { ResponsiveImage } from '../ResponsiveImage';

function FactCard({
  fact,
  start,
  delayMs,
}: {
  fact: SampleFact;
  start: boolean;
  delayMs: number;
}) {
  const count = useCountUp(fact.value, 1000, start);

  return (
    <div
      style={{ '--reveal-delay': `${delayMs}ms` } as React.CSSProperties}
      className={`reveal ${start ? 'is-visible' : ''} rounded-[16px] bg-white border border-[#D9E5F0] p-7 sm:p-8 shadow-soft/60`}
    >
      <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#12233D] tabular-nums">
        {count.toLocaleString('en-IN')}
        <span className="text-[#1F5A96]">{fact.suffix}</span>
      </p>
      <p className="mt-3 text-base font-semibold text-[#12233D]">{fact.label}</p>
      <p className="mt-1.5 text-sm text-[#4B5E76] leading-relaxed">{fact.detail}</p>
    </div>
  );
}

export function AboutBand() {
  const { ref, visible } = useReveal<HTMLElement>(0.1);
  const { ref: factsRef, visible: factsVisible } = useReveal<HTMLDivElement>(0.2);

  return (
    <section ref={ref} className="page-gutter py-16 lg:py-24">
      <div className={`reveal ${visible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 lg:mb-12`}>
        <div className="lg:col-span-7 space-y-3">
          <p className="text-sm font-medium text-[#1F5A96]">About Northlane Realty</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] font-semibold tracking-tight text-[#12233D] leading-[1.12]">
            Straightforward property advice built around how people actually live and work
          </h2>
        </div>
        <div className="lg:col-span-5 space-y-5">
          <p className="text-base text-[#4B5E76] leading-relaxed">
            Whether you are shortlisting a family home, leasing a quiet studio floor, or preparing a
            residence for sale, our team shares honest market context, clear paperwork, and calm
            scheduling from first viewing to handover.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F5A96] px-6 py-3 text-sm font-semibold text-white hover:bg-[#184879] transition-colors group"
          >
            Meet the team
            <ArrowRight className="card-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        className={`reveal ${visible ? 'is-visible' : ''} overflow-hidden rounded-[16px] aspect-[16/9] sm:aspect-[21/8] max-h-[440px] bg-[#EEF4F9] mb-8`}
        style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
      >
        <ResponsiveImage
          src={ASSETS.team_photo}
          alt="Northlane Realty advisory team gathered for a property consultation"
          sizes="(max-width: 767px) 100vw, 94vw"
          widths={[800, 1280, 1600]}
          className="h-full w-full object-cover object-[center_25%]"
        />
      </div>

      <div ref={factsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SAMPLE_FACTS.map((fact, idx) => (
          <FactCard key={fact.id} fact={fact} start={factsVisible} delayMs={idx * 90} />
        ))}
      </div>
    </section>
  );
}

export function FeaturedPropertiesBand() {
  const [mode, setMode] = useState<ListingMode>('buy');
  const { ref, visible } = useReveal<HTMLElement>(0.08);
  const items = PROPERTIES.filter((p) => p.mode === mode && p.featured).slice(0, 6);

  return (
    <section ref={ref} className="bg-[#EEF4F9]/60 page-gutter py-16 lg:py-24">
      <div className={`reveal ${visible ? 'is-visible' : ''} flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10`}>
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-[#1F5A96]">Featured properties</p>
          <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-tight text-[#12233D] leading-[1.15]">
            Explore handpicked homes and offices
          </h2>
        </div>

        {/* Smooth Buy / Rent segmented toggle */}
        <div
          role="group"
          aria-label="Filter featured properties by Buy or Rent"
          className="relative inline-flex self-start sm:self-auto rounded-full bg-white border border-[#D9E5F0] p-1 shadow-xs"
        >
          <span
            aria-hidden="true"
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#1F5A96] transition-transform duration-300 ease-out ${
              mode === 'rent' ? 'translate-x-full' : 'translate-x-0'
            }`}
          />
          <button
            type="button"
            aria-pressed={mode === 'buy'}
            onClick={() => setMode('buy')}
            className={`relative z-10 w-24 rounded-full py-2 text-sm font-semibold transition-colors ${
              mode === 'buy' ? 'text-white' : 'text-[#4B5E76] hover:text-[#12233D]'
            }`}
          >
            Buy
          </button>
          <button
            type="button"
            aria-pressed={mode === 'rent'}
            onClick={() => setMode('rent')}
            className={`relative z-10 w-24 rounded-full py-2 text-sm font-semibold transition-colors ${
              mode === 'rent' ? 'text-white' : 'text-[#4B5E76] hover:text-[#12233D]'
            }`}
          >
            Rent
          </button>
        </div>
      </div>

      <div key={mode} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 slide-fade">
        {items.map((property, idx) => (
          <PropertyCard
            key={property.id}
            property={property}
            visible={visible}
            delayMs={idx * 55}
          />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          to={`/${mode}`}
          className="inline-flex items-center gap-2 rounded-full border border-[#1F5A96] bg-white px-7 py-3 text-sm font-semibold text-[#1F5A96] hover:bg-[#1F5A96] hover:text-white transition-colors group"
        >
          View all {mode === 'buy' ? 'properties for sale' : 'rentals'}
          <ArrowRight className="card-arrow h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function PropertyTypesBand() {
  const { ref, visible } = useReveal<HTMLElement>(0.1);

  return (
    <section ref={ref} className="page-gutter py-16 lg:py-24">
      <div className={`reveal ${visible ? 'is-visible' : ''} space-y-2 mb-10 max-w-2xl`}>
        <p className="text-sm font-medium text-[#1F5A96]">Browse by type</p>
        <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-tight text-[#12233D] leading-[1.15]">
          Find the right fit for your next move
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROPERTY_TYPES.map((item, idx) => (
          <Link
            key={item.type}
            to={`/buy?type=${encodeURIComponent(item.type)}`}
            style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
            className={`group property-card reveal ${visible ? 'is-visible' : ''} relative overflow-hidden rounded-[16px] aspect-[4/5] bg-[#12233D]`}
          >
            <ResponsiveImage
              src={item.image}
              alt={`${item.title} properties`}
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
              widths={[640, 1024]}
              className="card-img h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#12233D]/85 via-[#12233D]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <ArrowRight className="card-arrow h-5 w-5 text-[#A9CFEA] shrink-0" aria-hidden="true" />
              </div>
              <p className="text-sm text-[#EEF4F9]/90 leading-snug">{item.caption}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HowWeHelpBand() {
  const { ref, visible } = useReveal<HTMLElement>(0.1);

  return (
    <section ref={ref} className="page-gutter py-16 lg:py-24 border-t border-[#EEF4F9]">
      <div className={`reveal ${visible ? 'is-visible' : ''} space-y-2 mb-10 max-w-2xl`}>
        <p className="text-sm font-medium text-[#1F5A96]">How we help</p>
        <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-tight text-[#12233D] leading-[1.15]">
          Four calm steps from first search to keys in hand
        </h2>
      </div>

      {/* 4 equal text cards with no connecting line */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {HOW_WE_HELP_STEPS.map((step, idx) => (
          <div
            key={step.number}
            style={{ '--reveal-delay': `${idx * 70}ms` } as React.CSSProperties}
            className={`reveal ${visible ? 'is-visible' : ''} flex flex-col rounded-[16px] bg-[#EEF4F9]/75 border border-[#D9E5F0] p-7 h-full`}
          >
            <span className="text-sm font-semibold text-[#1F5A96] tabular-nums mb-4">
              {step.number}
            </span>
            <h3 className="text-xl font-semibold text-[#12233D] mb-2.5">{step.title}</h3>
            <p className="text-sm text-[#4B5E76] leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ClientStoriesBand() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, visible } = useReveal<HTMLElement>(0.1);

  const count = CLIENT_STORIES.length;
  const active = CLIENT_STORIES[activeIndex];
  const secondary = CLIENT_STORIES[(activeIndex + 1) % count];

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % count);
  }

  return (
    <section ref={ref} className="bg-[#EEF4F9] page-gutter py-16 lg:py-24">
      <div className={`reveal ${visible ? 'is-visible' : ''} text-center max-w-2xl mx-auto space-y-2 mb-12`}>
        <p className="text-sm font-medium text-[#1F5A96]">Client stories</p>
        <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-tight text-[#12233D] leading-[1.15]">
          Experiences from buyers, tenants, and sellers
        </h2>
      </div>

      <div key={activeIndex} className="grid grid-cols-1 lg:grid-cols-2 gap-6 slide-fade">
        {[active, secondary].map((story, idx) => (
          <article
            key={story.id}
            className={`grid grid-cols-1 sm:grid-cols-[200px_1fr] overflow-hidden rounded-[16px] bg-white border border-[#D9E5F0] shadow-soft/60 ${
              idx === 1 ? 'hidden lg:grid' : 'grid'
            }`}
          >
            <div className="aspect-[4/3] sm:aspect-auto sm:h-full w-full overflow-hidden bg-[#DCECF8]">
              <ResponsiveImage
                src={story.image}
                alt={`Client story illustration for ${story.context}`}
                sizes="(max-width: 639px) 100vw, 240px"
                widths={[480, 800]}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-7 gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${story.rating} out of 5 stars`}>
                    {Array.from({ length: story.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#4B5E76]">{story.label}</span>
                </div>
                <blockquote className="text-base text-[#12233D] leading-relaxed">
                  “{story.quote}”
                </blockquote>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-[#EEF4F9]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF4F9] text-sm font-semibold text-[#1F5A96] shrink-0">
                  {story.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#12233D]">{story.name}</p>
                  <p className="text-xs text-[#4B5E76]">{story.context}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Slider controls */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous client story"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D9E5F0] bg-white text-[#12233D] hover:border-[#1F5A96] hover:text-[#1F5A96] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-2" role="tablist" aria-label="Select client story">
          {CLIENT_STORIES.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show story ${idx + 1} of ${count}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex ? 'w-7 bg-[#1F5A96]' : 'w-2.5 bg-[#A9CFEA] hover:bg-[#1F5A96]/60'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next client story"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1F5A96] text-white hover:bg-[#184879] transition-colors"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export function FaqBand() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const { ref, visible } = useReveal<HTMLElement>(0.1);

  return (
    <section ref={ref} className="page-gutter py-16 lg:py-24">
      <div className={`reveal ${visible ? 'is-visible' : ''} mx-auto max-w-3xl`}>
        <div className="text-center space-y-2 mb-10">
          <p className="text-sm font-medium text-[#1F5A96]">Frequently asked questions</p>
          <h2 className="text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-tight text-[#12233D] leading-[1.15]">
            Clear answers before your first visit
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-[16px] border border-[#D9E5F0] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-[#12233D] hover:bg-[#EEF4F9]/50 transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#1F5A96] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`panel-${item.id}`}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="accordion-inner">
                    <p className="px-6 pb-5 text-sm sm:text-base text-[#4B5E76] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SellWithUsBand() {
  const { ref, visible } = useReveal<HTMLElement>(0.1);

  return (
    <section ref={ref} className="page-gutter pb-16 lg:pb-24">
      <div
        className={`reveal ${visible ? 'is-visible' : ''} relative overflow-hidden rounded-[20px] min-h-[340px] sm:min-h-[380px] flex items-center bg-[#12233D]`}
      >
        <ResponsiveImage
          src={ASSETS.sell_bg}
          alt="Contemporary residential facade at dusk"
          sizes="(max-width: 767px) 100vw, 94vw"
          widths={[800, 1400, 2000, 2400]}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12233D]/90 via-[#12233D]/70 to-[#12233D]/35"
        />
        <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl space-y-5 text-white">
          <p className="text-sm font-medium text-[#A9CFEA]">Sell with Northlane</p>
          <h2 className="text-[clamp(1.9rem,3.4vw,3rem)] font-semibold tracking-tight leading-[1.12]">
            Thinking about selling or leasing your property?
          </h2>
          <p className="text-base text-[#EEF4F9]/90 leading-relaxed max-w-lg">
            Receive a grounded valuation range built from recent neighbourhood sales, competing
            listings, and honest presentation feedback.
          </p>
          <Link
            to="/sell"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#12233D] hover:bg-[#A9CFEA] transition-colors group"
          >
            Request a valuation
            <ArrowRight className="card-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
