import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Plus } from 'lucide-react';
import { CategoryId, getItemPrice, getMenuItemById, VadaPavVariant } from '../data/menuData';
import { CURTAIN_SLIDES, CurtainSlide } from '../data/editorialChapters';
import { getEveningChatsStatus } from '../lib/eveningChats';
import { useOrderSlip } from '../context/OrderSlipContext';

gsap.registerPlugin(ScrollTrigger);

interface CurtainShowcaseProps {
  onJumpToCategory: (categoryId: CategoryId) => void;
}

export const CurtainShowcase: React.FC<CurtainShowcaseProps> = ({ onJumpToCategory }) => {
  const { addItem } = useOrderSlip();
  const pinnedRef = useRef<HTMLDivElement>(null);
  const curtainRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerImgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const mobileCardRefs = useRef<(HTMLElement | null)[]>([]);
  const activeSlideRef = useRef(0);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [vadaVariant, setVadaVariant] = useState<VadaPavVariant>('classic');

  const chatsStatus = useMemo(() => getEveningChatsStatus(), []);
  const mumbaiVadaPav = useMemo(() => getMenuItemById('mumbai-vada-pav')!, []);
  const jungleeVadaPav = useMemo(() => getMenuItemById('junglee-vada-pav')!, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const container = pinnedRef.current;
      if (!container) return;

      // Slide 0 is base layer; slides 1..4 wipe up like velvet curtains
      CURTAIN_SLIDES.forEach((_, idx) => {
        const panel = curtainRefs.current[idx];
        const img = innerImgRefs.current[idx];
        if (!panel || !img) return;
        if (idx === 0) {
          gsap.set(panel, { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 });
          gsap.set(img, { yPercent: 0, scale: 1.06 });
        } else {
          gsap.set(panel, { clipPath: 'inset(100% 0% 0% 0%)', zIndex: idx + 1 });
          gsap.set(img, { yPercent: -12, scale: 1.12 });
        }
      });

      const steps = CURTAIN_SLIDES.length - 1;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=320%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const nextIdx = Math.min(
              CURTAIN_SLIDES.length - 1,
              Math.floor(self.progress * CURTAIN_SLIDES.length * 0.999)
            );
            if (nextIdx !== activeSlideRef.current) {
              activeSlideRef.current = nextIdx;
              setActiveSlideIdx(nextIdx);
            }
          },
        },
      });

      for (let i = 1; i <= steps; i++) {
        const panel = curtainRefs.current[i];
        const img = innerImgRefs.current[i];
        if (!panel || !img) continue;
        const pos = (i - 1) / steps;
        const dur = 1 / steps;

        tl.to(
          panel,
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: dur },
          pos
        ).to(img, { yPercent: 0, scale: 1.02, ease: 'none', duration: dur }, pos);
      }
    });

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      mobileCardRefs.current.forEach((el) => {
        if (!el) return;
        const imgWrap = el.querySelector('.mobile-curtain-frame');
        if (!imgWrap) return;
        gsap.fromTo(
          imgWrap,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.7 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const renderSlideDetails = (slide: CurtainSlide, compact = false) => {
    const primaryItem = getMenuItemById(slide.primaryItemId);
    const activePrice = primaryItem
      ? getItemPrice(primaryItem, slide.hasVadaPavToggle ? vadaVariant : undefined)
      : null;

    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold tracking-[0.22em] text-burgundy tabular-nums">
            {slide.index} / 0{CURTAIN_SLIDES.length}
          </span>
          <span className="h-px w-8 bg-burgundy/40" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-terracotta">
            {slide.eyebrow}
          </span>
        </div>

        <h3
          className={`font-display font-bold tracking-[-0.03em] leading-[1.02] text-espresso ${
            compact ? 'text-2xl' : 'text-3xl lg:text-5xl'
          }`}
        >
          {slide.title}
        </h3>

        <p className="font-display italic text-lg text-burgundy">{slide.subtitle}</p>
        <p className="text-sm sm:text-base text-espresso/75 leading-relaxed max-w-md">
          {slide.description}
        </p>

        {/* Interactive Classic / Crispy Toggle for Vada Pav */}
        {slide.hasVadaPavToggle && (
          <div className="space-y-3 pt-1">
            <div className="inline-flex border border-espresso/25 p-1 bg-parchment-deep">
              {(['classic', 'crispy'] as const).map((variant) => (
                <button
                  key={variant}
                  type="button"
                  onClick={() => setVadaVariant(variant)}
                  className={`px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors ${
                    vadaVariant === variant
                      ? variant === 'crispy'
                        ? 'bg-terracotta text-parchment'
                        : 'bg-burgundy text-parchment'
                      : 'text-espresso/70 hover:text-espresso'
                  }`}
                >
                  {variant === 'classic' ? 'Classic Soft' : 'Crispy (+₹10)'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 max-w-sm border-t border-espresso/15 pt-3">
              <div>
                <p className="text-xs font-semibold text-espresso/65">Mumbai Vada Pav</p>
                <p className="font-mono text-xl font-bold text-burgundy tabular-nums">
                  ₹{getItemPrice(mumbaiVadaPav, vadaVariant)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-espresso/65">Junglee Vada Pav</p>
                <p className="font-mono text-xl font-bold text-burgundy tabular-nums">
                  ₹{getItemPrice(jungleeVadaPav, vadaVariant)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Live IST Evening Chats Note */}
        {slide.isChatsSlide && (
          <div className="space-y-2 border-l-2 border-veg pl-4 py-1">
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-espresso inline-flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  chatsStatus.isLive ? 'bg-veg' : 'bg-gold'
                }`}
              />
              <span>{chatsStatus.label}</span>
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-espresso/75 tabular-nums">
              <span>Pani Puri ₹50</span>
              <span>Samosa Chat ₹69</span>
              <span>Aloo Tikki Chat ₹69</span>
            </div>
          </div>
        )}

        {/* Price + Action Row */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-espresso/15">
          {!slide.hasVadaPavToggle && !slide.isChatsSlide && activePrice !== null && (
            <span className="font-mono text-3xl font-bold text-burgundy tabular-nums">
              {slide.priceLabel ?? `₹${activePrice}`}
            </span>
          )}

          {primaryItem && (
            <button
              type="button"
              onClick={() =>
                addItem(primaryItem, slide.hasVadaPavToggle ? vadaVariant : undefined)
              }
              className="inline-flex items-center gap-2 px-5 py-3 bg-espresso text-parchment hover:bg-burgundy font-mono text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-gold" />
              <span>
                Add {slide.hasVadaPavToggle ? `${vadaVariant} Vada Pav` : 'to Order Slip'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onJumpToCategory(slide.jumpCategory)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-burgundy hover:text-espresso underline underline-offset-4 transition-colors"
          >
            <span>See all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  const activeSlide = CURTAIN_SLIDES[activeSlideIdx];

  return (
    <section id="highlights" className="relative bg-parchment text-espresso">
      {/* Desktop Pinned Velvet Curtain Showcase */}
      <div ref={pinnedRef} className="hidden md:flex h-[100svh] items-center overflow-hidden">
        <div className="max-w-[1440px] mx-auto w-full px-6 lg:px-10 pt-14 grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-espresso/55 mb-4">
                Curated Highlights — Scroll to reveal
              </p>
              {/* Slide Index Progress */}
              <div className="flex items-center gap-2 mb-6">
                {CURTAIN_SLIDES.map((s, idx) => (
                  <span
                    key={s.id}
                    className={`h-[2px] flex-1 transition-colors duration-300 ${
                      idx <= activeSlideIdx ? 'bg-burgundy' : 'bg-espresso/15'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div key={activeSlide.id} className="transition-opacity duration-300">
              {renderSlideDetails(activeSlide)}
            </div>
          </div>

          {/* Right Curtain-Wipe Image Frame */}
          <div className="col-span-7 relative h-[76svh] max-h-[720px] overflow-hidden bg-charcoal border border-espresso/15">
            {CURTAIN_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                ref={(el) => {
                  curtainRefs.current[idx] = el;
                }}
                className="absolute inset-0 w-full h-full overflow-hidden will-change-[clip-path]"
              >
                <img
                  ref={(el) => {
                    innerImgRefs.current[idx] = el;
                  }}
                  src={slide.image}
                  alt={slide.imageAlt}
                  decoding="async"
                  className="w-full h-full object-cover will-change-transform"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Clean Vertical Editorial Stack */}
      <div className="md:hidden px-5 py-20 space-y-16">
        <div className="border-b border-espresso/20 pb-5">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-terracotta mb-2">
            Signature Highlights
          </p>
          <h2 className="font-display font-bold text-3xl tracking-[-0.03em] text-espresso">
            Counter Favorites &amp; Combos
          </h2>
        </div>

        {CURTAIN_SLIDES.map((slide, idx) => (
          <article
            key={slide.id}
            ref={(el) => {
              mobileCardRefs.current[idx] = el;
            }}
            className="space-y-6 pb-12 border-b border-espresso/15 last:border-b-0 last:pb-0"
          >
            <div className="mobile-curtain-frame aspect-[4/3] w-full overflow-hidden bg-charcoal will-change-[clip-path]">
              <img
                src={slide.image}
                alt={slide.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {renderSlideDetails(slide, true)}
          </article>
        ))}
      </div>
    </section>
  );
};
