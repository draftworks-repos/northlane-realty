import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ASSETS, SAMPLE_FACTS, TEAM_MEMBERS } from '../data/properties';
import { ResponsiveImage } from '../components/ResponsiveImage';

const VALUES = [
  {
    title: 'Plain-spoken guidance',
    description:
      'We highlight maintenance history, natural light, road noise, and paperwork nuances early—so there are no surprises after you commit.',
  },
  {
    title: 'Focused shortlists',
    description:
      'Instead of sending twenty mismatched links, we share three to five homes that genuinely fit your layout, commute, and budget.',
  },
  {
    title: 'Calm negotiations',
    description:
      'Clear comps and open timelines help buyers, sellers, and landlords reach fair agreements without unnecessary pressure.',
  },
];

export function AboutPage() {
  useEffect(() => {
    document.title = 'About Us — Northlane Realty';
  }, []);

  return (
    <div className="page-gutter pt-6 pb-20 space-y-16 lg:space-y-20">
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-4">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-sm font-medium text-[#1F5A96]">About {SITE_CONFIG.brandName}</p>
          <h1 className="text-[clamp(2.1rem,3.8vw,3.35rem)] font-semibold tracking-tight text-[#12233D] leading-[1.1]">
            An advisory practice designed around trust and clarity
          </h1>
        </div>
        <div className="lg:col-span-5 space-y-4">
          <p className="text-base text-[#4B5E76] leading-relaxed">
            Northlane Realty helps families, founders, and landlords navigate residential and
            commercial decisions with calm preparation, honest market data, and dependable
            follow-through.
          </p>
          <p className="text-xs text-[#4B5E76]">{SITE_CONFIG.reraNumber}</p>
        </div>
      </section>

      {/* Wide architectural banner */}
      <section className="overflow-hidden rounded-[20px] aspect-[16/9] sm:aspect-[21/9] bg-[#EEF4F9]">
        <ResponsiveImage
          src={ASSETS.about_wide}
          alt="Sunlit modern architectural interior"
          priority
          sizes="(max-width: 767px) 100vw, 94vw"
          widths={[800, 1400, 2000, 2400]}
          className="h-full w-full object-cover"
        />
      </section>

      {/* Sample facts */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SAMPLE_FACTS.map((fact) => (
          <div
            key={fact.id}
            className="rounded-[16px] bg-[#EEF4F9]/75 border border-[#D9E5F0] p-7 sm:p-8"
          >
            <p className="text-4xl font-semibold text-[#12233D] tabular-nums">
              {fact.value}
              <span className="text-[#1F5A96]">{fact.suffix}</span>
            </p>
            <p className="mt-2.5 text-base font-semibold text-[#12233D]">{fact.label}</p>
            <p className="mt-1 text-sm text-[#4B5E76] leading-relaxed">{fact.detail}</p>
          </div>
        ))}
      </section>

      {/* How we work */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-medium text-[#1F5A96]">How we work</p>
          <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-semibold text-[#12233D]">
            Principles behind every shortlist
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map((item) => (
            <div key={item.title} className="rounded-[16px] bg-white border border-[#D9E5F0] p-7">
              <h3 className="text-lg font-semibold text-[#12233D] mb-2">{item.title}</h3>
              <p className="text-sm text-[#4B5E76] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#1F5A96]">Advisory team (sample profiles)</p>
            <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-semibold text-[#12233D]">
              People you will speak with directly
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#1F5A96] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#184879] transition-colors group"
          >
            Contact our team
            <ArrowRight className="card-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="rounded-[16px] border border-[#D9E5F0] bg-white p-6 space-y-3"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF4F9] text-base font-semibold text-[#1F5A96]">
                {member.initials}
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#12233D]">{member.name}</h3>
                <p className="text-sm font-medium text-[#1F5A96]">{member.role}</p>
                <p className="text-sm text-[#4B5E76] mt-1">{member.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
