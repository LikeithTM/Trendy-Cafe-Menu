import React, { useState } from 'react';
import {
  CheckSquare,
  ClipboardList,
  Maximize2,
  Minus,
  Plus,
  Share2,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useOrderSlip } from '../context/OrderSlipContext';
import { AryasLogo } from './AryasLogo';

export const OrderSlipDrawer: React.FC = () => {
  const {
    items,
    totalCount,
    totalAmount,
    hasSeasonalItems,
    isDrawerOpen,
    setDrawerOpen,
    isCounterMode,
    setCounterMode,
    updateQuantity,
    removeItem,
    clearSlip,
    toastMessage,
  } = useOrderSlip();

  const [checkedKeys, setCheckedKeys] = useState<Record<string, boolean>>({});

  const toggleChecked = (key: string) => {
    setCheckedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const buildWhatsAppUrl = () => {
    const lines = items.map((item, i) => {
      const variantLabel = item.variant
        ? ` (${item.variant === 'crispy' ? 'Crispy' : 'Classic'})`
        : '';
      const priceStr =
        item.isSeasonal || item.price === null
          ? 'Seasonal / Ask at Counter'
          : `₹${item.price * item.quantity}`;
      return `${i + 1}. ${item.name}${variantLabel} × ${item.quantity} — ${priceStr}`;
    });

    const totalLine = hasSeasonalItems
      ? `Total: ₹${totalAmount} (+ Seasonal item at counter)`
      : `Total: ₹${totalAmount}`;

    const message = [
      `*Arya's Cafe & Kitchen — Order Slip*`,
      `Gokulam 3rd Stage, Mysuru`,
      ``,
      ...lines,
      ``,
      `*${totalLine}*`,
      `(Pay via UPI / Cash at the self-service counter)`,
    ].join('\n');

    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      {/* Global Non-Blocking Toast */}
      <div
        className={`fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[75] px-4 py-2.5 bg-charcoal text-parchment border border-gold font-mono text-[11px] font-semibold tracking-[0.12em] uppercase transition-all duration-200 max-w-[92vw] ${
          toastMessage
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex items-center gap-2 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </span>
      </div>

      {/* Subtle Mobile Bottom Bar ONLY when totalCount > 0 */}
      {totalCount > 0 && !isDrawerOpen && !isCounterMode && (
        <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-burgundy text-parchment border-t border-gold/60">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3"
          >
            <span className="font-mono text-[11px] font-bold tracking-[0.18em] uppercase">
              Order Slip ({totalCount})
            </span>
            <span className="font-mono text-base font-bold text-gold tabular-nums">
              ₹{totalAmount}
              {hasSeasonalItems ? '+' : ''} →
            </span>
          </button>
        </div>
      )}

      {/* Slide-out Order Slip Drawer (ZERO backdrop-filter) */}
      <div
        aria-hidden={!isDrawerOpen}
        className={`fixed inset-0 z-[70] transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-charcoal/80"
        />

        <aside
          data-lenis-prevent
          aria-label="Order Slip Drawer"
          className={`absolute top-0 right-0 bottom-0 w-full max-w-md bg-parchment text-espresso flex flex-col border-l-2 border-gold transition-transform duration-300 ease-out ${
            isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="p-5 bg-charcoal text-parchment flex items-center justify-between border-b border-parchment/15">
            <div className="flex items-center gap-3">
              <ClipboardList className="w-5 h-5 text-gold" />
              <div>
                <h2 className="font-display font-bold text-xl leading-none text-parchment">
                  Order Slip
                </h2>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-parchment/60 mt-1 tabular-nums">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} • Ready for counter
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="p-1.5 text-parchment/75 hover:text-gold transition-colors"
              aria-label="Close Order Slip"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-6">
                <ClipboardList className="w-10 h-10 text-burgundy/40 mb-4" />
                <h3 className="font-display font-bold text-xl text-burgundy">
                  Your Order Slip is empty
                </h3>
                <p className="text-sm text-espresso/65 mt-2 max-w-xs">
                  Add any item or combo to prepare your list before walking up to the self-service
                  counter.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-espresso/55 pb-2 border-b border-espresso/15">
                  <span>Adjust quantities</span>
                  <button
                    type="button"
                    onClick={clearSlip}
                    className="inline-flex items-center gap-1 text-terracotta hover:text-burgundy font-bold"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear all</span>
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.key}
                    className="py-3 border-b border-espresso/15 flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover shrink-0 border border-espresso/15 bg-charcoal"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="veg-mark scale-90" aria-hidden="true" />
                        <p className="font-display font-bold text-sm text-espresso truncate">
                          {item.name}
                        </p>
                      </div>
                      {item.variant && (
                        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-burgundy">
                          {item.variant}
                        </span>
                      )}
                      <p className="font-mono text-xs font-bold text-burgundy mt-0.5 tabular-nums">
                        {item.isSeasonal || item.price === null
                          ? 'Seasonal / Ask at Counter'
                          : `₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}`}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <div className="inline-flex items-center border border-espresso/25 bg-parchment-deep">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          className="w-6 h-6 inline-flex items-center justify-center hover:bg-burgundy hover:text-parchment transition-colors"
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="min-w-[22px] text-center font-mono text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          className="w-6 h-6 inline-flex items-center justify-center hover:bg-burgundy hover:text-parchment transition-colors"
                          aria-label={`Add one more ${item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="font-mono text-[9px] uppercase tracking-[0.12em] text-espresso/45 hover:text-terracotta"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Drawer Footer */}
          {items.length > 0 && (
            <div className="p-5 bg-parchment-deep border-t-2 border-espresso space-y-3">
              <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-espresso/70">
                Self-Service Counter • Pay via UPI or Cash
              </p>

              <div className="flex items-baseline justify-between">
                <span className="font-sans text-sm font-bold text-espresso/80">Estimated Total</span>
                <div className="text-right">
                  <span className="font-mono font-bold text-3xl text-burgundy tabular-nums">
                    ₹{totalAmount}
                  </span>
                  {hasSeasonalItems && (
                    <span className="block font-mono text-[10px] font-bold text-terracotta uppercase">
                      + Seasonal item at counter
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setCounterMode(true);
                }}
                className="w-full py-3.5 bg-burgundy hover:bg-burgundy-light text-parchment font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5 text-gold" />
                <span>Show Counter Slip (Full-Screen)</span>
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-veg hover:bg-veg-light text-parchment font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share via WhatsApp</span>
              </a>
            </div>
          )}
        </aside>
      </div>

      {/* Full-Screen High-Contrast Counter Slip Mode */}
      {isCounterMode && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[80] bg-charcoal text-parchment overflow-y-auto p-4 sm:p-8 flex items-start sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Counter Order Slip Ticket"
        >
          <div className="w-full max-w-lg bg-parchment text-espresso border-4 border-gold overflow-hidden">
            {/* Ticket Header (NO Kannada text) */}
            <div className="bg-burgundy text-parchment p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <AryasLogo variant="compact" className="w-[74px]" />
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                    Counter Order Slip
                  </p>
                  <p className="font-display text-base font-bold text-parchment">
                    Arya&apos;s Cafe &amp; Kitchen
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCounterMode(false)}
                className="p-2 text-parchment/80 hover:text-gold transition-colors"
                aria-label="Close Counter Slip"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-b-2 border-dashed border-burgundy/25 mx-6" />

            <div className="p-6 space-y-2.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-espresso/60 mb-3">
                Show or read aloud at the counter ({totalCount} items)
              </p>

              {items.map((item, idx) => {
                const checked = !!checkedKeys[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleChecked(item.key)}
                    className={`w-full text-left flex items-center justify-between gap-3 p-3 border transition-colors ${
                      checked
                        ? 'bg-parchment-deep/50 border-espresso/15 opacity-55 line-through'
                        : 'bg-white border-espresso/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-veg shrink-0" />
                      ) : (
                        <Square className="w-5 h-5 text-burgundy shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="font-display font-bold text-base text-espresso leading-tight">
                          {idx + 1}. {item.name}
                          {item.variant && (
                            <span className="ml-1.5 font-mono text-[10px] uppercase px-1.5 py-0.5 bg-burgundy text-parchment">
                              {item.variant}
                            </span>
                          )}
                        </p>
                        <p className="font-mono text-xs font-bold text-burgundy tabular-nums">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-lg text-espresso tabular-nums shrink-0">
                      {item.isSeasonal || item.price === null
                        ? 'ASK'
                        : `₹${item.price * item.quantity}`}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bg-charcoal text-parchment p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  Total Bill
                </span>
                <span className="font-mono font-bold text-4xl text-gold tabular-nums">
                  ₹{totalAmount}
                  {hasSeasonalItems ? '+' : ''}
                </span>
              </div>
              <p className="text-xs text-parchment/70">
                Pay via UPI (GPay / PhonePe / Paytm) or Cash at the counter.
                {hasSeasonalItems ? ' Seasonal shake price confirmed at counter.' : ''}
              </p>
              <div className="flex gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-veg hover:bg-veg-light text-parchment font-mono text-[11px] font-bold tracking-[0.16em] uppercase inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setCounterMode(false)}
                  className="flex-1 py-3 bg-gold hover:bg-gold-soft text-charcoal font-mono text-[11px] font-bold tracking-[0.16em] uppercase transition-colors"
                >
                  Back to Menu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
