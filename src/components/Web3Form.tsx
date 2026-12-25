import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { validateInquiryForm, type InquiryFieldErrors } from '../lib/propertyUtils';

export type InquiryVariant = 'visit' | 'enquiry' | 'valuation' | 'contact';

interface Web3FormProps {
  variant: InquiryVariant;
  subject: string;
  submitLabel: string;
  propertyTitle?: string;
  defaultMessage?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function Web3Form({
  variant,
  subject,
  submitLabel,
  propertyTitle,
  defaultMessage = '',
  compact = false,
  onSuccess,
}: Web3FormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [address, setAddress] = useState('');
  const [approxArea, setApproxArea] = useState('');
  const [message, setMessage] = useState(defaultMessage);
  const [botcheck, setBotcheck] = useState('');

  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const isValuation = variant === 'valuation';
  const showDate = variant === 'visit' || variant === 'enquiry';
  const requireMessage = variant === 'contact';

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validateInquiryForm(
      { name, email, phone, message, address, botcheck },
      { requireMessage, requireAddress: isValuation }
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.botcheck) {
        setServerError('We could not verify this submission. Please reload and try again.');
      }
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const payload = {
        access_key: SITE_CONFIG.web3formsAccessKey,
        subject,
        from_name: SITE_CONFIG.brandName,
        botcheck: botcheck ? '1' : '',
        inquiry_type: variant,
        ...(propertyTitle ? { property: propertyTitle } : {}),
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        ...(showDate && preferredDate ? { preferred_visit_date: preferredDate } : {}),
        ...(isValuation ? { property_type: propertyType, locality_address: address.trim(), approx_area_sqft: approxArea.trim() } : {}),
        message: message.trim() || '(No additional note provided)',
      };

      const response = await fetch(SITE_CONFIG.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;

      if (!response.ok || !data || data.success !== true) {
        const messageText =
          data?.message ||
          'Your request could not be sent right now. Please call us or chat with us directly.';
        setServerError(messageText);
        return;
      }

      setConfirmed(true);
      setName('');
      setEmail('');
      setPhone('');
      setPreferredDate('');
      setAddress('');
      setApproxArea('');
      setMessage('');
      onSuccess?.();
    } catch {
      setServerError(
        'Network error while sending your request. Please check your connection, call us, or chat with us.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    return (
      <div
        role="status"
        className="rounded-[16px] bg-[#EEF4F9] border border-[#A9CFEA] p-6 text-[#12233D] space-y-3"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-[#1F5A96] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h4 className="text-base font-semibold">Request received</h4>
            <p className="text-sm text-[#4B5E76] leading-relaxed">
              Thank you for reaching out to {SITE_CONFIG.brandName}. An advisor will contact you shortly
              to confirm next steps.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setConfirmed(false)}
          className="text-sm font-medium text-[#1F5A96] hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-[12px] border border-[#D9E5F0] bg-white px-4 py-2.5 text-sm text-[#12233D] placeholder:text-[#4B5E76]/70 focus:border-[#1F5A96] focus:outline-none focus:ring-2 focus:ring-[#A9CFEA]/50 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-3.5' : 'space-y-4'}>
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={botcheck}
            onChange={(e) => setBotcheck(e.target.value)}
          />
        </label>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div>
        <label htmlFor={`${variant}-name`} className="block text-sm font-medium text-[#12233D] mb-1">
          Full name *
        </label>
        <input
          id={`${variant}-name`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          className={inputBase}
        />
        {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
      </div>

      <div className={compact ? 'space-y-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label htmlFor={`${variant}-email`} className="block text-sm font-medium text-[#12233D] mb-1">
            Email *
          </label>
          <input
            id={`${variant}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={inputBase}
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor={`${variant}-phone`} className="block text-sm font-medium text-[#12233D] mb-1">
            Phone *
          </label>
          <input
            id={`${variant}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className={inputBase}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
      </div>

      {isValuation && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="valuation-type" className="block text-sm font-medium text-[#12233D] mb-1">
                Property type
              </label>
              <select
                id="valuation-type"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className={inputBase}
              >
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Commercial">Commercial</option>
                <option value="Plot">Plot</option>
              </select>
            </div>
            <div>
              <label htmlFor="valuation-area" className="block text-sm font-medium text-[#12233D] mb-1">
                Approx. area (sq ft)
              </label>
              <input
                id="valuation-area"
                type="text"
                inputMode="numeric"
                value={approxArea}
                onChange={(e) => setApproxArea(e.target.value)}
                placeholder="e.g. 2200"
                className={inputBase}
              />
            </div>
          </div>

          <div>
            <label htmlFor="valuation-address" className="block text-sm font-medium text-[#12233D] mb-1">
              Locality or address *
            </label>
            <input
              id="valuation-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Whitefield, Bengaluru"
              aria-invalid={Boolean(errors.address)}
              className={inputBase}
            />
            {errors.address && <p className="mt-1 text-xs text-red-700">{errors.address}</p>}
          </div>
        </>
      )}

      {showDate && (
        <div>
          <label htmlFor={`${variant}-date`} className="block text-sm font-medium text-[#12233D] mb-1">
            Preferred visit date
          </label>
          <input
            id={`${variant}-date`}
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={inputBase}
          />
        </div>
      )}

      <div>
        <label htmlFor={`${variant}-message`} className="block text-sm font-medium text-[#12233D] mb-1">
          {requireMessage ? 'Message *' : 'Note (optional)'}
        </label>
        <textarea
          id={`${variant}-message`}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            isValuation
              ? 'Floor, age of building, renovations, or preferred timing...'
              : 'Share your timeline, budget, or questions...'
          }
          aria-invalid={Boolean(errors.message)}
          className={`${inputBase} resize-y`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F5A96] px-6 py-3 text-sm font-semibold text-white hover:bg-[#184879] transition-colors disabled:opacity-70"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {submitting ? 'Sending...' : submitLabel}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EEF4F9] text-sm">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="inline-flex items-center gap-1.5 font-medium text-[#12233D] hover:text-[#1F5A96] transition-colors"
        >
          <Phone className="h-4 w-4 text-[#1F5A96]" aria-hidden="true" />
          Call us
        </a>
        <a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-[#1F5A96] hover:text-[#184879] transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Chat with us
        </a>
      </div>
    </form>
  );
}
