import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { AryasLogo } from './AryasLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-charcoal text-parchment pt-16 pb-10 border-t border-parchment/15 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-parchment/15">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <AryasLogo variant="full" className="w-[175px]" />
            <p className="text-sm text-parchment/70 max-w-sm leading-relaxed">
              100% Pure Vegetarian Mumbai-meets-Mysuru neighborhood cafe serving hot cutting chai,
              authentic Vada Pav, Butter Pav Bhaji, frothy filter coffee &amp; thick Belgian shakes.
            </p>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-veg-light">
              <span className="veg-mark" aria-hidden="true" />
              <span>100% Pure Vegetarian Kitchen</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-gold">
              Index
            </h4>
            <ul className="space-y-2.5 text-sm text-parchment/75">
              {[
                { id: 'chapters', label: 'Signature Chapters' },
                { id: 'highlights', label: 'Counter Highlights' },
                { id: 'moods', label: 'Order By Craving' },
                { id: 'menu', label: 'Full Menu (74 Items)' },
                { id: 'visit', label: 'Location & Map' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-gold transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-gold">
              Location
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-parchment/75 leading-relaxed">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
              <div>
                {CAFE_INFO.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <p className="font-mono text-[11px] text-gold-soft pt-1">
              Evening Chats: {CAFE_INFO.eveningChatsWindow.label}
            </p>
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-parchment hover:text-gold underline underline-offset-4 transition-colors pt-1"
            >
              <span>Google Maps Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Oversized Architectural Watermark */}
        <div className="py-10 sm:py-12 text-center select-none pointer-events-none overflow-hidden">
          <p className="font-display font-bold uppercase tracking-[-0.04em] text-[clamp(2.4rem,9vw,8.2rem)] leading-none text-parchment/[0.06] whitespace-nowrap">
            Arya&apos;s Cafe &amp; Kitchen
          </p>
        </div>

        {/* Bottom Line & NSS Community Credit */}
        <div className="pt-6 border-t border-parchment/15 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] tracking-[0.14em] uppercase text-parchment/55 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {CAFE_INFO.name}, Mysuru — Self-Service • Dine-In • Takeaway
          </p>
          <p className="text-parchment/75">
            Digital presence crafted to empower local Mysuru businesses — NSS Community Initiative.
          </p>
        </div>
      </div>
    </footer>
  );
};
