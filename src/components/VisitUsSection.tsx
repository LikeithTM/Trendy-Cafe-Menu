import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Clock, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { getEveningChatsStatus } from '../lib/eveningChats';
import { useOrderSlip } from '../context/OrderSlipContext';

gsap.registerPlugin(ScrollTrigger);

export const VisitUsSection: React.FC = () => {
  const { showToast } = useOrderSlip();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const chatsStatus = useMemo(() => getEveningChatsStatus(), []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const card = cardRef.current;
      const section = sectionRef.current;
      if (!card || !section) return;

      gsap.fromTo(
        card,
        { scale: 0.93 },
        {
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 20%',
            scrub: 0.8,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.fullAddress);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CAFE_INFO.fullAddress;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showToast('Address copied to clipboard');
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="visit"
      ref={sectionRef}
      className="relative bg-parchment text-espresso pt-6 pb-16 sm:pb-24 px-3 sm:px-6 lg:px-10 overflow-hidden"
    >
      <div
        ref={cardRef}
        className="max-w-[1440px] mx-auto bg-burgundy text-parchment border border-gold/30 overflow-hidden will-change-transform origin-center"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Embedded Google Maps */}
          <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[460px] bg-charcoal">
            <iframe
              src={CAFE_INFO.mapsEmbedUrl}
              title="Arya's Cafe & Kitchen Location Map"
              className="w-full h-full min-h-[340px] sm:min-h-[460px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Right: Editorial Address & Details */}
          <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="border-b border-parchment/20 pb-5">
                <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
                  Visit Us • Gokulam 3rd Stage
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.98] text-parchment">
                  Find Us in <span className="italic text-gold">Mysuru</span>
                </h2>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <address className="not-italic text-sm sm:text-base text-parchment/90 leading-relaxed">
                  {CAFE_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="block mt-2 font-mono text-[11px] text-parchment/55 tabular-nums">
                    12.337943° N, 76.620781° E
                  </span>
                </address>
              </div>

              {/* Evening Chats Live IST Block */}
              <div className="border-l-2 border-gold pl-4 py-1 space-y-1.5">
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-gold inline-flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Evening Chats Counter</span>
                </p>
                <p className="font-display font-bold text-xl text-parchment">
                  {CAFE_INFO.eveningChatsWindow.label}
                </p>
                <p className="font-mono text-[11px] text-parchment/75 inline-flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      chatsStatus.isLive ? 'bg-veg-light' : 'bg-gold'
                    }`}
                  />
                  <span>
                    {chatsStatus.isLive ? 'Live right now' : 'Opens at 4:00 PM'} •{' '}
                    {chatsStatus.istTimeString}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-parchment/75 pt-2 border-t border-parchment/15">
                {CAFE_INFO.serviceModes.map((mode) => (
                  <span key={mode}>{mode}</span>
                ))}
              </div>

              {CAFE_INFO.phoneNumber && (
                <div className="flex items-center gap-2 text-sm font-semibold text-gold">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:${CAFE_INFO.phoneNumber}`} className="hover:underline">
                    {CAFE_INFO.phoneNumber}
                  </a>
                </div>
              )}

              {CAFE_INFO.openingHours && (
                <p className="text-xs text-parchment/70">Cafe Hours: {CAFE_INFO.openingHours}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-parchment/20">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="flex-1 py-3 px-4 border border-parchment/40 hover:border-gold text-parchment hover:text-gold font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-gold" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>

              <a
                href={CAFE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 bg-gold hover:bg-gold-soft text-charcoal font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
