import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Property } from '../data/properties';
import { formatArea, formatBedrooms, formatPrice } from '../lib/propertyUtils';
import { ResponsiveImage } from './ResponsiveImage';

interface PropertyCardProps {
  property: Property;
  delayMs?: number;
  visible?: boolean;
}

export function PropertyCard({ property, delayMs = 0, visible = true }: PropertyCardProps) {
  return (
    <Link
      to={`/property/${property.slug}`}
      style={{ '--reveal-delay': `${delayMs}ms` } as React.CSSProperties}
      className={`group property-card reveal ${visible ? 'is-visible' : ''} flex flex-col overflow-hidden rounded-[16px] bg-white border border-[#D9E5F0] h-full`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF4F9]">
        <ResponsiveImage
          src={property.image}
          alt={property.title}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          widths={[640, 1024, 1400]}
          className="card-img h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#4B5E76] mb-1.5">
          <span className="font-medium text-[#1F5A96]">
            {property.mode === 'buy' ? 'For sale' : 'For rent'} · {property.type}
          </span>
          <span className="tabular-nums">{property.status}</span>
        </div>

        <h3 className="text-lg font-semibold text-[#12233D] leading-snug mb-1 group-hover:text-[#1F5A96] transition-colors">
          {property.title}
        </h3>

        <p className="text-sm text-[#4B5E76] line-clamp-2 mb-4">{property.summary}</p>

        <div className="mt-auto space-y-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#4B5E76] pt-3 border-t border-[#EEF4F9]">
            <span className="inline-flex items-center gap-1 text-[#12233D] font-medium">
              <MapPin className="h-3.5 w-3.5 text-[#1F5A96]" aria-hidden="true" />
              {property.location}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatBedrooms(property)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatArea(property.areaSqFt)}</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-xl font-semibold text-[#12233D] tabular-nums">
              {formatPrice(property.price, property.mode)}
            </span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-[#1F5A96] whitespace-nowrap">
              View home
              <ArrowRight className="card-arrow h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
