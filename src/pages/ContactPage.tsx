import { useEffect } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Web3Form } from '../components/Web3Form';

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact — Northlane Realty';
  }, []);

  return (
    <div className="page-gutter pt-6 pb-20 space-y-12">
      <div className="rounded-[20px] bg-[#EEF4F9] border border-[#D9E5F0] px-6 sm:px-10 py-10 sm:py-12">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-medium text-[#1F5A96]">Contact us</p>
          <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-semibold tracking-tight text-[#12233D] leading-[1.1]">
            Start a conversation about your next move
          </h1>
          <p className="text-base text-[#4B5E76] leading-relaxed">
            Reach out to book a private viewing, ask about a listing, or speak with our sales and
            leasing desk.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-[16px] bg-[#EEF4F9]/75 border border-[#D9E5F0] p-6 sm:p-7 space-y-5">
            <h2 className="text-xl font-semibold text-[#12233D]">Office details</h2>

            <ul className="space-y-4 text-sm text-[#12233D]">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#1F5A96] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-[#4B5E76]">{SITE_CONFIG.contact.officeAddress}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-[#1F5A96] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Office hours</p>
                  <p className="text-[#4B5E76]">{SITE_CONFIG.contact.hours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-[#1F5A96] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-[#4B5E76] hover:text-[#1F5A96] transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#1F5A96] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Telephone</p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="text-[#4B5E76] hover:text-[#1F5A96] transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#D9E5F0]">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#12233D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1F5A96] transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call us
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1F5A96] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#184879] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat with us
              </a>
            </div>
          </div>

          <p className="text-xs text-[#4B5E76] px-1">{SITE_CONFIG.reraNumber}</p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[16px] bg-white border border-[#D9E5F0] shadow-soft p-6 sm:p-8 lg:p-10 space-y-5">
            <div>
              <h2 className="text-2xl font-semibold text-[#12233D]">Send a message</h2>
              <p className="text-sm text-[#4B5E76] mt-1">
                Tell us whether you are buying, renting, or selling and how you prefer to be reached.
              </p>
            </div>
            <Web3Form
              variant="contact"
              subject="New contact message — Northlane Realty"
              submitLabel="Send message"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
