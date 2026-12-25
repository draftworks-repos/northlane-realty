import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/buy', label: 'Buy' },
  { to: '/rent', label: 'Rent' },
  { to: '/sell', label: 'Sell' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

interface HeaderProps {
  onBookVisit: () => void;
}

export function Header({ onBookVisit }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Close drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full pt-3 pb-2 page-gutter pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-between gap-6 rounded-full bg-white/95 backdrop-blur-md border border-[#D9E5F0] shadow-soft px-4 sm:px-6 h-16">
          {/* Brand */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#12233D] font-bold text-lg tracking-tight whitespace-nowrap shrink-0"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1F5A96] text-white shrink-0">
              <Building2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>{SITE_CONFIG.brandName}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 ${
                    isActive
                      ? 'text-[#1F5A96] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#1F5A96] after:rounded-full'
                      : 'text-[#12233D]/80 hover:text-[#1F5A96]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Primary Action & Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBookVisit}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#1F5A96] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#184879] transition-colors whitespace-nowrap shrink-0"
            >
              Book a visit
            </button>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#D9E5F0] bg-white text-[#12233D] hover:bg-[#EEF4F9] transition-colors shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Right-side overlay drawer for mobile & tablet (does not shift the page) */}
      <div
        className="drawer-backdrop fixed inset-0 z-50 bg-[#12233D]/45 lg:hidden"
        data-open={drawerOpen}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
        data-open={drawerOpen}
        className="drawer-panel-right fixed top-0 right-0 bottom-0 z-50 w-[min(320px,86vw)] bg-white shadow-soft-lg flex flex-col lg:hidden"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#EEF4F9]">
          <Link
            to="/"
            onClick={() => setDrawerOpen(false)}
            className="inline-flex items-center gap-2 font-bold text-[#12233D] text-base"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#1F5A96] text-white">
              <Building2 className="h-4 w-4" aria-hidden="true" />
            </span>
            {SITE_CONFIG.brandName}
          </Link>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4F9] text-[#12233D] hover:bg-[#D9E5F0] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col px-4 py-4 gap-1 overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `rounded-[12px] px-4 py-3 text-base font-medium transition-colors ${
                  isActive ? 'bg-[#EEF4F9] text-[#1F5A96]' : 'text-[#12233D] hover:bg-[#EEF4F9]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-6 border-t border-[#EEF4F9] space-y-3">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onBookVisit();
            }}
            className="w-full rounded-full bg-[#1F5A96] px-6 py-3 text-sm font-semibold text-white hover:bg-[#184879] transition-colors"
          >
            Book a visit
          </button>
          <div className="flex items-center justify-between text-sm pt-1">
            <a href={SITE_CONFIG.contact.phoneHref} className="font-medium text-[#12233D] hover:text-[#1F5A96]">
              Call us
            </a>
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1F5A96] hover:text-[#184879]"
            >
              Chat with us
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
