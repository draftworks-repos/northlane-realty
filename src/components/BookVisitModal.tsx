import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Web3Form } from './Web3Form';

interface BookVisitModalProps {
  open: boolean;
  onClose: () => void;
}

export function BookVisitModal({ open, onClose }: BookVisitModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-visit-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="absolute inset-0 bg-[#12233D]/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[16px] bg-white shadow-soft-lg border border-[#D9E5F0] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2 id="book-visit-title" className="text-2xl font-semibold text-[#12233D]">
              Book a visit
            </h2>
            <p className="text-sm text-[#4B5E76] mt-1">
              Pick a convenient date and an advisor will confirm your tour.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4F9] text-[#12233D] hover:bg-[#D9E5F0] transition-colors shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <Web3Form
          variant="visit"
          subject="New visit booking — Northlane Realty"
          submitLabel="Confirm visit request"
          compact
        />
      </div>
    </div>
  );
}
