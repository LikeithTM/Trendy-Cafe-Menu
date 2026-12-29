import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Plus, Shuffle } from 'lucide-react';
import {
  CRAVING_PRESETS,
  getItemPrice,
  getMenuItemById,
  MENU_ITEMS,
  MenuItem,
  VadaPavVariant,
} from '../data/menuData';
import { useOrderSlip } from '../context/OrderSlipContext';

gsap.registerPlugin(ScrollTrigger);

interface RandomCombo {
  snack: MenuItem;
  drink: MenuItem;
  variant?: VadaPavVariant;
  total: number;
}

function buildRandomCombo(): RandomCombo {
  const snacks = MENU_ITEMS.filter(
    (m) => m.kind === 'snack' && !m.isSeasonal && m.price !== null && m.price <= 105
  );
  const drinks = MENU_ITEMS.filter(
    (m) => m.kind === 'drink' && !m.isSeasonal && m.price !== null && m.price <= 85
  );

  for (let i = 0; i < 40; i++) {
    const s = snacks[Math.floor(Math.random() * snacks.length)];
    const d = drinks[Math.floor(Math.random() * drinks.length)];
    const v: VadaPavVariant | undefined = s.variants
      ? Math.random() > 0.5
        ? 'crispy'
        : 'classic'
      : undefined;
    const sp = getItemPrice(s, v) ?? 999;
    const dp = getItemPrice(d) ?? 999;
    if (sp + dp <= 150) {
      return { snack: s, drink: d, variant: v, total: sp + dp };
    }
  }

  const fallbackSnack = getMenuItemById('mumbai-vada-pav')!;
  const fallbackDrink = getMenuItemById('mumbai-masala-chai')!;
  return {
    snack: fallbackSnack,
    drink: fallbackDrink,
    variant: 'classic',
    total: 65,
  };
}

export const HorizontalMoodReel: React.FC = () => {
  const { addItemsBatch } = useOrderSlip();
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [randomCombo, setRandomCombo] = useState<RandomCombo>(() => buildRandomCombo());
  const [isShuffling, setIsShuffling] = useState(false);

  const cards = useMemo(() => {
    return CRAVING_PRESETS.map((preset, idx) => {
      const resolved = preset.items
        .map((entry) => {
          const item = getMenuItemById(entry.itemId);
          if (!item) return null;
          return {
            item,
            variant: entry.variant,
            unitPrice: getItemPrice(item, entry.variant) ?? 0,
          };
        })
        .filter((x): x is { item: MenuItem; variant: VadaPavVariant | undefined; unitPrice: number } => x !== null);

      return {
        preset,
        index: String(idx + 1).padStart(2, '0'),
        heroImage: resolved[0]?.item.image ?? '',
        resolved,
      };
    });
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight * 1.6, getScrollAmount() + 260)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Inner image counter-parallax using containerAnimation
      const parallaxImgs = track.querySelectorAll<HTMLImageElement>('.reel-parallax-img');
      parallaxImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('article'),
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const handleShuffle = () => {
    setIsShuffling(true);
    window.setTimeout(() => {
      setRandomCombo(buildRandomCombo());
      setIsShuffling(false);
    }, 180);
  };

  return (
    <section
      id="moods"
      ref={wrapperRef}
      className="relative bg-charcoal text-parchment overflow-hidden py-16 md:py-0 md:h-[100svh] md:flex md:flex-col md:justify-center"
    >
      {/* Section Heading */}
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-6 lg:px-10 mb-8 md:mb-10 pt-2 md:pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-gold mb-2">
            Mood &amp; Budget Pairings
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-parchment">
            Order By <span className="italic text-gold">Craving</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-parchment/55 flex items-center gap-2">
          <span className="hidden md:inline">Scroll horizontally through moods</span>
          <span className="md:hidden">Swipe moods</span>
          <ArrowRight className="w-3.5 h-3.5 text-gold" />
        </p>
      </div>

      {/* Track: Horizontal Scroll-Scrubbed on Desktop / Native Touch Snap on Mobile */}
      <div className="w-full overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none no-scrollbar">
        <div
          ref={trackRef}
          className="flex gap-5 md:gap-7 px-5 sm:px-6 lg:px-10 w-max md:w-max will-change-transform pb-2"
        >
          {cards.map(({ preset, index, heroImage, resolved }) => (
            <article
              key={preset.id}
              className="snap-center shrink-0 w-[84vw] sm:w-[62vw] md:w-[44vw] lg:w-[34vw] xl:w-[30vw] bg-espresso border border-parchment/15 flex flex-col overflow-hidden"
            >
              {/* Parallax Food Poster Frame */}
              <div className="aspect-[16/10] w-full overflow-hidden bg-charcoal relative">
                <img
                  src={heroImage}
                  alt={preset.label}
                  loading="lazy"
                  className="reel-parallax-img w-full h-full object-cover scale-[1.18] will-change-transform"
                />
              </div>

              {/* Clean Non-Overlapping Poster Copy */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-parchment/15">
                    <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-gold tabular-nums">
                      MOOD {index}
                    </span>
                    <span className="font-mono text-2xl font-bold text-gold tabular-nums">
                      ₹{preset.totalPrice}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-parchment leading-tight">
                    {preset.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-parchment/65 mt-1.5 leading-relaxed">
                    {preset.moodNote}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs sm:text-sm">
                    {resolved.map(({ item, variant, unitPrice }) => (
                      <li
                        key={`${item.id}-${variant ?? 'std'}`}
                        className="flex items-center justify-between gap-3 text-parchment/85"
                      >
                        <span className="truncate">
                          {item.name}
                          {variant ? ` (${variant})` : ''}
                        </span>
                        <span className="font-mono text-xs text-parchment/65 tabular-nums shrink-0">
                          ₹{unitPrice}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => addItemsBatch(preset.items, preset.label)}
                    className="w-full py-3 bg-gold hover:bg-gold-soft text-charcoal font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Combo to Slip — ₹{preset.totalPrice}</span>
                  </button>

                  {preset.altItems && preset.altTotal && (
                    <button
                      type="button"
                      onClick={() =>
                        addItemsBatch(preset.altItems!, 'Maska Bun + Mysore Filter Coffee')
                      }
                      className="w-full py-2 border border-parchment/20 hover:border-gold/60 text-parchment/75 hover:text-gold font-mono text-[10px] tracking-[0.14em] uppercase transition-colors"
                    >
                      Or ₹{preset.altTotal} Swap: Maska Bun + Filter Coffee
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}

          {/* Card 06: Interactive Surprise Me Randomizer */}
          <article className="snap-center shrink-0 w-[84vw] sm:w-[62vw] md:w-[44vw] lg:w-[34vw] xl:w-[30vw] bg-burgundy border border-gold/50 flex flex-col overflow-hidden">
            <div className="aspect-[16/10] w-full overflow-hidden bg-charcoal relative">
              <img
                src={randomCombo.snack.image}
                alt={randomCombo.snack.name}
                loading="lazy"
                className="reel-parallax-img w-full h-full object-cover scale-[1.18] will-change-transform"
              />
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-parchment/20">
                  <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-gold">
                    06 • UNDER ₹150
                  </span>
                  <span className="font-mono text-2xl font-bold text-gold tabular-nums">
                    ₹{randomCombo.total}
                  </span>
                </div>

                <h3 className="font-display italic font-bold text-2xl text-parchment leading-tight">
                  Surprise Me Pairing
                </h3>
                <p className="text-xs sm:text-sm text-parchment/75 mt-1.5 leading-relaxed">
                  Shuffle a fresh snack + drink combination straight from our real menu under ₹150.
                </p>

                <ul className="mt-4 space-y-1.5 text-xs sm:text-sm">
                  <li className="flex items-center justify-between gap-3 text-parchment">
                    <span className="truncate">
                      {randomCombo.snack.name}
                      {randomCombo.variant ? ` (${randomCombo.variant})` : ''}
                    </span>
                    <span className="font-mono text-xs text-gold-soft tabular-nums shrink-0">
                      ₹{getItemPrice(randomCombo.snack, randomCombo.variant)}
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-3 text-parchment">
                    <span className="truncate">{randomCombo.drink.name}</span>
                    <span className="font-mono text-xs text-gold-soft tabular-nums shrink-0">
                      ₹{getItemPrice(randomCombo.drink)}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="w-full py-2.5 border border-gold text-gold hover:bg-charcoal/40 font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Shuffle className={`w-3.5 h-3.5 ${isShuffling ? 'animate-spin' : ''}`} />
                  <span>Shuffle Another Combo</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addItemsBatch(
                      [
                        { itemId: randomCombo.snack.id, variant: randomCombo.variant },
                        { itemId: randomCombo.drink.id },
                      ],
                      'Surprise Combo'
                    )
                  }
                  className="w-full py-3 bg-parchment hover:bg-gold text-charcoal font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Pairing — ₹{randomCombo.total}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
