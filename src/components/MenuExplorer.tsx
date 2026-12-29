import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Minus, Plus, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  getItemPrice,
  MENU_ITEMS,
  MenuItem,
  QUICK_FILTERS,
  QuickFilterId,
  VadaPavVariant,
} from '../data/menuData';
import { useOrderSlip } from '../context/OrderSlipContext';
import { getEveningChatsStatus } from '../lib/eveningChats';

interface MenuExplorerProps {
  activeCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
}

const COMPACT_QUICK_FILTERS: { id: QuickFilterId; label: string }[] = QUICK_FILTERS.filter((f) =>
  ['all', 'under-50', 'bestsellers', 'chats', 'combos'].includes(f.id)
);

export const MenuExplorer: React.FC<MenuExplorerProps> = ({
  activeCategory,
  onCategoryChange,
}) => {
  const { addItem, updateQuantity, getItemQuantity } = useOrderSlip();
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<QuickFilterId>('all');
  const [globalVadaVariant, setGlobalVadaVariant] = useState<VadaPavVariant>('classic');
  const [rowVariants, setRowVariants] = useState<Record<string, VadaPavVariant>>({});

  const chatsStatus = useMemo(() => getEveningChatsStatus(), []);

  // GSAP quickTo Cursor-Hover Preview refs (ZERO React re-renders on mousemove)
  const previewWrapRef = useRef<HTMLDivElement>(null);
  const previewImgRef = useRef<HTMLImageElement>(null);
  const previewTitleRef = useRef<HTMLParagraphElement>(null);
  const previewPriceRef = useRef<HTMLSpanElement>(null);
  const hoverEnabledRef = useRef(false);
  const quickXRef = useRef<((v: number) => void) | null>(null);
  const quickYRef = useRef<((v: number) => void) | null>(null);
  const quickRotRef = useRef<((v: number) => void) | null>(null);
  const lastXRef = useRef(0);

  useEffect(() => {
    const canHover =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    hoverEnabledRef.current = canHover;
    if (!canHover) return;

    const previewEl = previewWrapRef.current;
    if (!previewEl) return;

    gsap.set(previewEl, { xPercent: -50, yPercent: -50, scale: 0.85, opacity: 0 });
    quickXRef.current = gsap.quickTo(previewEl, 'x', { duration: 0.34, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(previewEl, 'y', { duration: 0.34, ease: 'power3.out' });
    quickRotRef.current = gsap.quickTo(previewEl, 'rotation', {
      duration: 0.4,
      ease: 'power3.out',
    });

    const handleMove = (e: MouseEvent) => {
      quickXRef.current?.(e.clientX + 26);
      quickYRef.current?.(e.clientY - 12);
      const dx = e.clientX - lastXRef.current;
      lastXRef.current = e.clientX;
      const clampedTilt = Math.max(-9, Math.min(9, dx * 0.45));
      quickRotRef.current?.(clampedTilt);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  const showPreview = (item: MenuItem, priceLabel: string) => {
    if (!hoverEnabledRef.current || !previewWrapRef.current) return;
    if (previewImgRef.current && previewImgRef.current.src !== item.image) {
      previewImgRef.current.src = item.image;
      previewImgRef.current.alt = item.name;
    }
    if (previewTitleRef.current) previewTitleRef.current.textContent = item.name;
    if (previewPriceRef.current) previewPriceRef.current.textContent = priceLabel;
    gsap.to(previewWrapRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.24,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  };

  const hidePreview = () => {
    if (!hoverEnabledRef.current || !previewWrapRef.current) return;
    gsap.to(previewWrapRef.current, {
      opacity: 0,
      scale: 0.86,
      duration: 0.2,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const getEffectiveVariant = (item: MenuItem): VadaPavVariant | undefined => {
    if (!item.variants) return undefined;
    return rowVariants[item.id] ?? globalVadaVariant;
  };

  const handleGlobalVariantChange = (variant: VadaPavVariant) => {
    setGlobalVadaVariant(variant);
    setRowVariants({});
  };

  const handleQuickFilterClick = (filterId: QuickFilterId) => {
    setQuickFilter(filterId);
    if (filterId !== 'all') onCategoryChange('all');
  };

  const handleCategoryClick = (cat: CategoryId | 'all') => {
    onCategoryChange(cat);
    if (cat !== 'all') setQuickFilter('all');
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) return false;

      if (quickFilter === 'under-50') {
        const minPrice = item.variants ? item.variants.classic : item.price;
        if (minPrice === null || minPrice >= 50) return false;
      } else if (quickFilter === 'bestsellers') {
        if (!item.isBestseller && !item.isSignature) return false;
      } else if (quickFilter === 'chats') {
        if (item.categoryId !== 'evening-chats') return false;
      } else if (quickFilter === 'combos') {
        if (item.categoryId !== 'value-combos') return false;
      }

      if (q) {
        const category = CATEGORIES.find((c) => c.id === item.categoryId);
        const haystack = [
          item.name,
          item.description,
          category?.name ?? '',
          item.badge ?? '',
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [activeCategory, quickFilter, searchQuery]);

  const groupedCategories = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      items: filteredItems.filter((item) => item.categoryId === cat.id),
    })).filter((g) => g.items.length > 0);
  }, [filteredItems]);

  return (
    <section
      id="menu"
      className="relative bg-parchment text-espresso py-20 sm:py-28"
      onMouseLeave={hidePreview}
    >
      {/* Desktop Cursor-Hover Food Preview (GPU quickTo, ZERO React re-renders) */}
      <div
        ref={previewWrapRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-[256px] pointer-events-none z-40 bg-charcoal border border-gold/60 overflow-hidden shadow-2xl will-change-transform"
        style={{ opacity: 0 }}
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-espresso">
          <img
            ref={previewImgRef}
            src=""
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 bg-charcoal text-parchment">
          <p ref={previewTitleRef} className="font-display text-sm font-bold truncate" />
          <span
            ref={previewPriceRef}
            className="font-mono text-xs font-bold text-gold tabular-nums shrink-0"
          />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Editorial Menu Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-espresso/20">
          <div>
            <p className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-burgundy mb-2">
              100% Pure Vegetarian • Exact Counter Prices
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.03em] leading-[0.95] text-espresso">
              The Full <span className="italic text-burgundy">Menu</span>
            </h2>
          </div>

          <div className="w-full lg:w-[400px] flex flex-col gap-3">
            <div className="relative border-b-2 border-espresso/30 focus-within:border-burgundy transition-colors">
              <Search className="w-4 h-4 text-burgundy absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, paneer, maggi, lassi..."
                aria-label="Search menu items"
                className="w-full pl-7 pr-8 py-2.5 bg-transparent text-sm font-medium text-espresso placeholder:text-espresso/45 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="p-1 text-espresso/50 hover:text-burgundy absolute right-0 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                {COMPACT_QUICK_FILTERS.map((f) => {
                  const active = quickFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => handleQuickFilterClick(f.id)}
                      className={`font-mono text-[10px] font-bold tracking-[0.16em] uppercase pb-0.5 border-b transition-colors ${
                        active
                          ? 'text-burgundy border-burgundy'
                          : 'text-espresso/55 border-transparent hover:text-espresso'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-espresso/55 tabular-nums">
                {filteredItems.length} Items
              </span>
            </div>
          </div>
        </div>

        {/* Sticky Solid Category Bar (ZERO backdrop-filter) */}
        <div className="sticky top-16 sm:top-[72px] z-30 -mx-5 px-5 sm:mx-0 sm:px-0 py-3.5 mb-12 bg-parchment border-b border-espresso/15">
          <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => handleCategoryClick('all')}
              className={`shrink-0 font-mono text-[11px] font-bold tracking-[0.16em] uppercase pb-1 border-b-2 transition-colors ${
                activeCategory === 'all'
                  ? 'border-burgundy text-burgundy'
                  : 'border-transparent text-espresso/55 hover:text-espresso'
              }`}
            >
              All ({MENU_ITEMS.length})
            </button>
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`shrink-0 font-mono text-[11px] font-bold tracking-[0.16em] uppercase pb-1 border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? 'border-burgundy text-burgundy'
                      : 'border-transparent text-espresso/55 hover:text-espresso'
                  }`}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {groupedCategories.length === 0 ? (
          <div className="py-20 text-center border-y border-espresso/15">
            <p className="font-display font-bold text-2xl text-burgundy mb-2">
              No dishes matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-espresso/65 mb-6">
              Try searching for Vada Pav, Chai, Paneer, Maggi, Pizza, or Lassi.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setQuickFilter('all');
                onCategoryChange('all');
              }}
              className="px-6 py-2.5 bg-espresso text-parchment hover:bg-burgundy font-mono text-[11px] font-bold tracking-[0.16em] uppercase transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {groupedCategories.map(({ category, items }, catIdx) => (
              <div key={category.id} id={`cat-${category.id}`} className="scroll-mt-36">
                {/* Category Heading */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 mb-2 border-b-2 border-espresso">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-bold text-burgundy tabular-nums">
                        {String(catIdx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.02em] text-espresso">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-espresso/65 mt-1">{category.subtitle}</p>
                  </div>

                  {category.id === 'vada-pav' && (
                    <div className="inline-flex border border-espresso/30 p-0.5 bg-parchment-deep self-start md:self-auto">
                      <button
                        type="button"
                        onClick={() => handleGlobalVariantChange('classic')}
                        className={`px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase transition-colors ${
                          globalVadaVariant === 'classic'
                            ? 'bg-burgundy text-parchment'
                            : 'text-espresso/70 hover:text-espresso'
                        }`}
                      >
                        Classic (Soft)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGlobalVariantChange('crispy')}
                        className={`px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase transition-colors ${
                          globalVadaVariant === 'crispy'
                            ? 'bg-terracotta text-parchment'
                            : 'text-espresso/70 hover:text-espresso'
                        }`}
                      >
                        Crispy (+₹10)
                      </button>
                    </div>
                  )}
                </div>

                {/* Evening Chats Live Notice */}
                {category.id === 'evening-chats' && (
                  <div className="py-3 border-b border-espresso/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold tracking-[0.12em] uppercase inline-flex items-center gap-2 text-espresso">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          chatsStatus.isLive ? 'bg-veg' : 'bg-gold'
                        }`}
                      />
                      {chatsStatus.isLive
                        ? 'Live Right Now — Serving Fresh Evening Chats Until 10:00 PM'
                        : 'Evening Chats Counter Opens Daily: 4:00 PM – 10:00 PM IST'}
                    </span>
                    <span className="font-mono text-espresso/55">{chatsStatus.istTimeString}</span>
                  </div>
                )}

                {/* Magazine Editorial Rows */}
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-14">
                  {items.map((item) => {
                    const effectiveVariant = getEffectiveVariant(item);
                    const price = getItemPrice(item, effectiveVariant);
                    const priceDisplay =
                      item.isSeasonal || price === null ? 'SEASONAL' : `₹${price}`;
                    const qty = getItemQuantity(item.id, effectiveVariant);
                    const keyForStepper = effectiveVariant
                      ? `${item.id}:${effectiveVariant}`
                      : item.id;

                    return (
                      <article
                        key={item.id}
                        onMouseEnter={() => showPreview(item, priceDisplay)}
                        onMouseLeave={hidePreview}
                        className="group py-4 border-b border-espresso/15 hover:border-burgundy transition-colors flex items-start justify-between gap-4"
                      >
                        <div className="flex items-start gap-3.5 min-w-0 flex-1">
                          {/* Mobile Compact Thumbnail (< md) */}
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="md:hidden w-16 h-16 aspect-square object-cover shrink-0 bg-charcoal border border-espresso/15"
                          />

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="veg-mark" aria-label="Pure Vegetarian" />
                              <h4 className="font-display font-bold text-lg text-espresso group-hover:text-burgundy transition-colors leading-snug">
                                {item.name}
                              </h4>
                              {(item.isBestseller || item.isSignature) && (
                                <span className="font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-terracotta">
                                  {item.isSignature ? 'SIGNATURE' : 'BESTSELLER'}
                                </span>
                              )}
                            </div>

                            <p className="text-xs sm:text-[13px] text-espresso/65 mt-1 leading-relaxed">
                              {item.description}
                            </p>

                            {/* Inline Classic / Crispy row toggle for Vada Pav */}
                            {item.variants && effectiveVariant && (
                              <div className="mt-2.5 inline-flex border border-espresso/20 bg-parchment-deep p-0.5">
                                {(['classic', 'crispy'] as const).map((v) => (
                                  <button
                                    key={v}
                                    type="button"
                                    onClick={() =>
                                      setRowVariants((prev) => ({ ...prev, [item.id]: v }))
                                    }
                                    className={`px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition-colors ${
                                      effectiveVariant === v
                                        ? v === 'crispy'
                                          ? 'bg-terracotta text-parchment'
                                          : 'bg-burgundy text-parchment'
                                        : 'text-espresso/65 hover:text-espresso'
                                    }`}
                                  >
                                    {v} ₹{item.variants![v]}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Tabular Price & Stepper */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="text-right">
                            <span
                              className={`font-mono font-bold tabular-nums ${
                                item.isSeasonal || price === null
                                  ? 'text-xs tracking-[0.1em] text-terracotta'
                                  : 'text-lg text-burgundy'
                              }`}
                            >
                              {priceDisplay}
                            </span>
                            {(item.isSeasonal || price === null) && (
                              <span className="block font-mono text-[9px] uppercase tracking-[0.1em] text-espresso/50">
                                Ask at Counter
                              </span>
                            )}
                          </div>

                          {qty > 0 ? (
                            <div className="inline-flex items-center bg-burgundy text-parchment border border-burgundy">
                              <button
                                type="button"
                                onClick={() => updateQuantity(keyForStepper, -1)}
                                className="w-7 h-7 inline-flex items-center justify-center hover:bg-espresso/30"
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center font-mono text-xs font-bold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(keyForStepper, 1)}
                                className="w-7 h-7 inline-flex items-center justify-center hover:bg-espresso/30"
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => addItem(item, effectiveVariant)}
                              className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1.5 border border-espresso/30 text-espresso hover:bg-espresso hover:text-parchment transition-colors"
                            >
                              {item.isSeasonal ? '+ Note' : '+ Add'}
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
