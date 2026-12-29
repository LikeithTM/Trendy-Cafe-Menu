import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Minus, Plus } from 'lucide-react';
import { CategoryId, getItemPrice, getMenuItemById } from '../data/menuData';
import { SIGNATURE_CHAPTERS } from '../data/editorialChapters';
import { useOrderSlip } from '../context/OrderSlipContext';

gsap.registerPlugin(ScrollTrigger);

// Dark-lit, warm amber studio editorial hero photograph (Arya's Signature Belgian Chocolate Shake)
const HERO_PORTAL_IMAGE =
  'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=1600&q=85';

interface HeroPortalStageProps {
  onJumpToCategory: (categoryId: CategoryId) => void;
}

export const HeroPortalStage: React.FC<HeroPortalStageProps> = ({ onJumpToCategory }) => {
  const { addItem, updateQuantity, getItemQuantity } = useOrderSlip();

  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const portalScaleRef = useRef<HTMLDivElement>(null);
  const topTextRef = useRef<HTMLDivElement>(null);
  const bottomTextRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const bgLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const manualOverrideRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const selectChapter = (nextIdx: number, fromUserClick = false) => {
    if (fromUserClick) {
      manualOverrideRef.current = true;
    }
    if (nextIdx === activeIndexRef.current) return;
    const prevIdx = activeIndexRef.current;
    activeIndexRef.current = nextIdx;
    setActiveIndex(nextIdx);

    const nextLayer = bgLayerRefs.current[nextIdx];
    const prevLayer = bgLayerRefs.current[prevIdx];
    if (!nextLayer) return;

    // Ensure crisp wipe ordering
    bgLayerRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === nextIdx) el.style.zIndex = '3';
      else if (idx === prevIdx) el.style.zIndex = '2';
      else el.style.zIndex = '1';
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(nextLayer, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 });
      if (prevLayer) gsap.set(prevLayer, { opacity: 0 });
      return;
    }

    const img = nextLayer.querySelector('img');
    gsap.killTweensOf(nextLayer);
    if (img) gsap.killTweensOf(img);

    gsap.fromTo(
      nextLayer,
      { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1 },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.65, ease: 'power3.out' }
    );
    if (img) {
      gsap.fromTo(img, { scale: 1.09 }, { scale: 1, duration: 0.85, ease: 'power3.out' });
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Initialize bg layers: chapter 0 visible, others clipped
    bgLayerRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx === 0) {
        gsap.set(el, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, zIndex: 2 });
      } else {
        gsap.set(el, { clipPath: 'inset(100% 0% 0% 0%)', opacity: 1, zIndex: 1 });
      }
    });

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: reduce)', () => {
      setIsReducedMotion(true);
      if (portalRef.current) {
        gsap.set(portalRef.current, { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
      }
      if (scrimRef.current) gsap.set(scrimRef.current, { opacity: 1 });
      if (stageRef.current) gsap.set(stageRef.current, { opacity: 1, y: 0 });
    });

    const buildPinnedTimeline = (initialClip: string, endDistance: string) => {
      setIsReducedMotion(false);
      const portal = portalRef.current;
      const portalScale = portalScaleRef.current;
      const topText = topTextRef.current;
      const bottomText = bottomTextRef.current;
      const scrim = scrimRef.current;
      const stage = stageRef.current;
      const progressBar = progressBarRef.current;

      if (!portal || !portalScale || !topText || !bottomText || !scrim || !stage) return;

      gsap.set(portal, { clipPath: initialClip });
      gsap.set(portalScale, { scale: 1.08, transformOrigin: 'center center' });
      gsap.set(topText, { yPercent: 0, opacity: 1 });
      gsap.set(bottomText, { yPercent: 0, opacity: 1 });
      gsap.set(scrim, { opacity: 0 });
      gsap.set(stage, { opacity: 0, y: 44, pointerEvents: 'none' });
      if (progressBar) gsap.set(progressBar, { scaleX: 0.25 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: endDistance,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            // Enable clickability on stage once visible
            stage.style.pointerEvents = p >= 0.48 ? 'auto' : 'none';

            // Release manual override only when user scrolls back before stage
            if (p < 0.42) {
              manualOverrideRef.current = false;
            }

            if (p >= 0.54) {
              const chapterProgress = Math.min(0.999, (p - 0.54) / 0.46);
              if (progressBar) {
                gsap.set(progressBar, { scaleX: Math.max(0.08, (p - 0.54) / 0.46) });
              }
              if (!manualOverrideRef.current) {
                const idx = Math.floor(chapterProgress * SIGNATURE_CHAPTERS.length);
                if (idx !== activeIndexRef.current) {
                  selectChapter(idx, false);
                }
              }
            } else {
              if (progressBar) gsap.set(progressBar, { scaleX: 0.08 });
            }
          },
        },
      });

      // 0% -> 42%: Headlines part outward & fade
      tl.to(
        topText,
        { yPercent: -90, opacity: 0, ease: 'power2.inOut', duration: 0.4 },
        0
      )
        .to(
          bottomText,
          { yPercent: 90, opacity: 0, ease: 'power2.inOut', duration: 0.4 },
          0
        )
        // 0% -> 45%: Portal expands to full viewport via GPU clip-path + inner scale settle
        .to(
          portal,
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 0.45 },
          0
        )
        .to(portalScale, { scale: 1, ease: 'power2.out', duration: 0.48 }, 0)
        // 36% -> 50%: Dark gradient scrim fades in
        .to(scrim, { opacity: 1, ease: 'power1.inOut', duration: 0.14 }, 0.36)
        // 44% -> 58%: Signature Chapters stage glides up
        .to(stage, { opacity: 1, y: 0, ease: 'power3.out', duration: 0.16 }, 0.44)
        // Hold timeline until 1.0 so scrub spans all 4 chapters cleanly
        .to({}, { duration: 0.4 }, 0.6);
    };

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      buildPinnedTimeline('inset(16% 24% 16% 24% round 16px)', '+=220%');
    });

    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      buildPinnedTimeline('inset(18% 8% 18% 8% round 14px)', '+=160%');
    });

    return () => mm.revert();
  }, []);

  const currentChapter = SIGNATURE_CHAPTERS[activeIndex];

  return (
    <section
      id="chapters"
      ref={sectionRef}
      className={`relative w-full bg-charcoal text-parchment overflow-hidden ${
        isReducedMotion ? 'min-h-[100svh] py-20' : 'h-[100svh]'
      }`}
    >
      {/* Layer 1: Expanding Full-Bleed Portal Backdrop (perfectly centered via symmetrical inset) */}
      <div
        ref={portalRef}
        className="absolute inset-0 left-0 top-0 w-full h-full will-change-[clip-path] overflow-hidden bg-charcoal"
        style={{
          clipPath: isReducedMotion
            ? 'inset(0% 0% 0% 0% round 0px)'
            : 'inset(16% 24% 16% 24% round 16px)',
        }}
      >
        <div
          ref={portalScaleRef}
          className="w-full h-full relative will-change-transform origin-center"
        >
          {SIGNATURE_CHAPTERS.map((chapter, idx) => (
            <div
              key={chapter.id}
              ref={(el) => {
                bgLayerRefs.current[idx] = el;
              }}
              className="absolute inset-0 w-full h-full will-change-[clip-path]"
            >
              <img
                src={idx === 0 ? HERO_PORTAL_IMAGE : chapter.image}
                alt={idx === 0 ? "Arya's Signature Belgian Chocolate Shake in warm studio light" : chapter.imageAlt}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
                className="w-full h-full object-cover object-center will-change-transform"
              />
            </div>
          ))}
        </div>

        {/* Subtle vertical dark vignette directly on the hero portal image */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(17,12,10,0.45) 0%, rgba(17,12,10,0.12) 45%, rgba(17,12,10,0.65) 100%)',
          }}
        />
      </div>

      {/* Layer 2: Hero Framing Typography (Clean spacing & soft contrast shadow) */}
      {!isReducedMotion && (
        <>
          <div
            ref={topTextRef}
            className="absolute top-[78px] sm:top-[84px] inset-x-0 px-4 text-center z-20 pointer-events-none will-change-transform"
          >
            <p className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-gold mb-2">
              100% Pure Veg • High Tension Double Rd, Mysuru
            </p>
            <h1
              className="font-display font-bold uppercase tracking-[-0.02em] leading-[0.9] text-[clamp(2rem,6.2vw,5.8rem)] text-parchment"
              style={{
                wordSpacing: '0.12em',
                textShadow: '0 4px 28px rgba(17,12,10,0.72), 0 1px 4px rgba(17,12,10,0.9)',
              }}
            >
              Mumbai Street Soul.
            </h1>
          </div>

          <div
            ref={bottomTextRef}
            className="absolute bottom-5 sm:bottom-6 inset-x-0 px-4 text-center z-20 pointer-events-none will-change-transform"
          >
            <p
              className="font-display italic font-bold uppercase tracking-[-0.02em] leading-[0.92] text-[clamp(2rem,6.2vw,5.8rem)] text-gold"
              style={{
                wordSpacing: '0.12em',
                textShadow: '0 4px 28px rgba(17,12,10,0.78), 0 1px 4px rgba(17,12,10,0.92)',
              }}
            >
              Mysuru Coffee Heart.
            </p>
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-parchment/80 mt-2.5 inline-flex items-center gap-2">
              <span>Scroll to enter the kitchen</span>
              <ArrowDown className="w-3.5 h-3.5 text-gold" />
            </p>
          </div>
        </>
      )}

      {/* Layer 3: Pure CSS Gradient Scrim (ZERO backdrop-filter) */}
      <div
        ref={scrimRef}
        className="absolute inset-0 z-10 pointer-events-none will-change-[opacity]"
        style={{
          background:
            'linear-gradient(180deg, rgba(17,12,10,0.74) 0%, rgba(17,12,10,0.48) 38%, rgba(17,12,10,0.92) 100%)',
          opacity: isReducedMotion ? 1 : 0,
        }}
      />

      {/* Layer 4: Signature Chapters Interactive Stage */}
      <div
        ref={stageRef}
        className="relative z-30 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-24 pb-6 sm:pb-10 flex flex-col justify-between will-change-transform"
      >
        {/* Top Chapter Tabs + Progress Rail */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-parchment/20 pb-3">
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-gold tabular-nums">
                {currentChapter.index} / 0{SIGNATURE_CHAPTERS.length}
              </span>
              <span className="hidden sm:inline font-mono text-[10px] tracking-[0.24em] uppercase text-parchment/60">
                Signature Chapters
              </span>
            </div>

            <div className="w-32 sm:w-48 h-[2px] bg-parchment/20 overflow-hidden shrink-0">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-gold origin-left will-change-transform"
                style={{ transform: `scaleX(${(activeIndex + 1) / SIGNATURE_CHAPTERS.length})` }}
              />
            </div>
          </div>

          <div
            className="flex items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar pb-1"
            role="tablist"
            aria-label="Signature chapters"
          >
            {SIGNATURE_CHAPTERS.map((chapter, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectChapter(idx, true)}
                  className={`shrink-0 pb-2 text-left border-b-2 transition-colors ${
                    active
                      ? 'border-gold text-parchment'
                      : 'border-transparent text-parchment/55 hover:text-parchment/90'
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-[0.18em] text-gold mr-2">
                    {chapter.index}
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap">
                    {chapter.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Content + Quick-Add Item Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pt-4">
          <div className="lg:col-span-6 space-y-3">
            <p className="font-mono text-[11px] tracking-[0.24em] uppercase text-gold">
              Chapter {currentChapter.index} — {currentChapter.tabLabel}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl xl:text-6xl leading-[0.98] tracking-[-0.03em] text-parchment">
              {currentChapter.headline}
            </h2>
            <p className="text-sm sm:text-base text-parchment/80 max-w-lg leading-relaxed">
              {currentChapter.description}
            </p>
            <button
              type="button"
              onClick={() => onJumpToCategory(currentChapter.jumpCategory)}
              className="pt-1 inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.2em] uppercase text-gold hover:text-gold-soft underline underline-offset-4 transition-colors"
            >
              <span>Explore full category in menu</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-6 space-y-2.5">
            {currentChapter.items.map((ref) => {
              const item = getMenuItemById(ref.itemId);
              if (!item) return null;
              const price = getItemPrice(item, ref.variant);
              const qty = getItemQuantity(item.id, ref.variant);
              const stepperKey = ref.variant ? `${item.id}:${ref.variant}` : item.id;

              return (
                <div
                  key={stepperKey}
                  className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 sm:py-3.5 bg-charcoal/85 border border-parchment/15 hover:border-gold/50 transition-colors"
                >
                  <div className="min-w-0 flex items-center gap-3">
                    <span className="veg-mark" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm sm:text-lg text-parchment truncate">
                        {item.name}
                        {ref.variant && (
                          <span className="ml-2 font-mono text-[10px] tracking-[0.14em] uppercase text-gold">
                            ({ref.variant})
                          </span>
                        )}
                      </p>
                      <p className="hidden sm:block text-xs text-parchment/60 truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-sm sm:text-base font-bold text-gold tabular-nums">
                      ₹{price}
                    </span>

                    {qty > 0 ? (
                      <div className="inline-flex items-center border border-gold/70 bg-burgundy text-parchment">
                        <button
                          type="button"
                          onClick={() => updateQuantity(stepperKey, -1)}
                          className="w-7 h-7 inline-flex items-center justify-center hover:bg-charcoal/40"
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs font-bold tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(stepperKey, 1)}
                          className="w-7 h-7 inline-flex items-center justify-center hover:bg-charcoal/40"
                          aria-label={`Add one more ${item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => addItem(item, ref.variant)}
                        className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase px-3 py-1.5 bg-parchment text-charcoal hover:bg-gold transition-colors whitespace-nowrap"
                      >
                        + Add
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
