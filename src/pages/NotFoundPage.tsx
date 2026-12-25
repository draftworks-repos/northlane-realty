import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found — Northlane Realty';
  }, []);

  return (
    <div className="page-gutter py-24 sm:py-32 text-center space-y-6">
      <p className="text-sm font-semibold text-[#1F5A96]">404</p>
      <h1 className="text-[clamp(2rem,4vw,3.2rem)] font-semibold tracking-tight text-[#12233D]">
        We could not find that page
      </h1>
      <p className="text-base text-[#4B5E76] max-w-md mx-auto">
        The link may be outdated or mistyped. Head back home or explore our current sample
        listings.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="rounded-full bg-[#1F5A96] px-6 py-3 text-sm font-semibold text-white hover:bg-[#184879] transition-colors"
        >
          Back to home
        </Link>
        <Link
          to="/buy"
          className="rounded-full border border-[#D9E5F0] bg-white px-6 py-3 text-sm font-semibold text-[#12233D] hover:bg-[#EEF4F9] transition-colors"
        >
          Properties for sale
        </Link>
        <Link
          to="/rent"
          className="rounded-full border border-[#D9E5F0] bg-white px-6 py-3 text-sm font-semibold text-[#12233D] hover:bg-[#EEF4F9] transition-colors"
        >
          Rentals
        </Link>
      </div>
    </div>
  );
}
