import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';
import { AryasLogo } from './AryasLogo';
import { getEveningChatsStatus } from '../lib/eveningChats';
import { useOrderSlip } from '../context/OrderSlipContext';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'chapters', label: 'Chapters' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'moods', label: 'Moods' },
  { id: 'menu', label: 'Menu' },
  { id: 'visit', label: 'Visit' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { totalCount, setDrawerOpen } = useOrderSlip();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatsStatus, setChatsStatus] = useState(() => getEveningChatsStatus());
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setChatsStatus(getEveningChatsStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-charcoal border-b border-parchment/15'
          : 'bg-charcoal/85 border-b border-parchment/10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: SVG Logo + English Architectural Label */}
        <button
          type="button"
          onClick={() => handleLinkClick('top')}
          className="flex items-center gap-3 text-left shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          aria-label="Arya's Cafe and Kitchen home"
        >
          <AryasLogo variant="compact" className="w-[70px] sm:w-[78px]" />
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-bold text-sm tracking-tight text-parchment">
              Arya&apos;s
            </span>
            <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-parchment/60 mt-1">
              Gokulam • Mysuru
            </span>
          </div>
        </button>

        {/* Center: Clean Tracked Uppercase Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-parchment/75 hover:text-gold transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right: Minimal Status + Order Slip Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('menu')}
            title={`Current Mysuru time: ${chatsStatus.istTimeString}`}
            className="hidden xl:inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-parchment/75 hover:text-gold transition-colors"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                chatsStatus.isLive ? 'bg-veg-light' : 'bg-gold'
              }`}
              aria-hidden="true"
            />
            <span>{chatsStatus.isLive ? 'Chats Live' : 'Chats 4 PM'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-3.5 py-2 border border-gold/70 text-gold hover:bg-gold hover:text-charcoal transition-colors whitespace-nowrap"
            aria-label="Open Order Slip"
          >
            ORDER SLIP ({totalCount})
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-1.5 text-parchment hover:text-gold transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-width Mobile Editorial Dropdown (No Blur) */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden bg-charcoal border-t border-parchment/15 px-5 py-4"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-parchment/10">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="py-3.5 text-left font-sans text-xs font-semibold tracking-[0.22em] uppercase text-parchment/85 hover:text-gold transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-parchment/10 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-parchment/65">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                chatsStatus.isLive ? 'bg-veg-light' : 'bg-gold'
              }`}
            />
            <span>{chatsStatus.label}</span>
          </div>
        </nav>
      )}

      {/* 2px GPU-composited Gold Scroll Progress Rail */}
      <div
        ref={progressRef}
        className="h-[2px] w-full bg-gold origin-left will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  );
};
