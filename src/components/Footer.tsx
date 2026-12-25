import { Link } from 'react-router-dom';
import { Building2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#12233D] text-white">
      <div className="page-gutter py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white font-bold text-xl tracking-tight">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1F5A96] text-white">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-sm text-[#D9E5F0] leading-relaxed max-w-sm">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs text-[#A9CFEA]/90">
              {SITE_CONFIG.reraNumber}
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#D9E5F0]">
              <li><Link to="/" className="hover:text-[#A9CFEA] transition-colors">Home</Link></li>
              <li><Link to="/buy" className="hover:text-[#A9CFEA] transition-colors">Buy</Link></li>
              <li><Link to="/rent" className="hover:text-[#A9CFEA] transition-colors">Rent</Link></li>
              <li><Link to="/sell" className="hover:text-[#A9CFEA] transition-colors">Sell</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-2.5 text-sm text-[#D9E5F0]">
              <li><Link to="/about" className="hover:text-[#A9CFEA] transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#A9CFEA] transition-colors">Contact</Link></li>
              <li><Link to="/sell" className="hover:text-[#A9CFEA] transition-colors">Request a valuation</Link></li>
              <li><Link to="/buy?type=Villa" className="hover:text-[#A9CFEA] transition-colors">Villas for sale</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">Get in touch</h3>
            <ul className="space-y-2.5 text-sm text-[#D9E5F0]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#A9CFEA] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#A9CFEA] shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#A9CFEA] shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-[#A9CFEA] transition-colors">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-sm font-medium text-white transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call us
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F5A96] hover:bg-[#A9CFEA] hover:text-[#12233D] px-4 py-2 text-sm font-medium text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat with us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#D9E5F0]/80">
          <p>© {year} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>{SITE_CONFIG.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
