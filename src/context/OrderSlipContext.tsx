import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getItemPrice, getMenuItemById, MenuItem, VadaPavVariant } from '../data/menuData';

export interface OrderSlipItem {
  key: string;
  itemId: string;
  name: string;
  price: number | null;
  priceLabel?: string;
  isSeasonal?: boolean;
  variant?: VadaPavVariant;
  quantity: number;
  image: string;
}

interface OrderSlipContextValue {
  items: OrderSlipItem[];
  totalCount: number;
  totalAmount: number;
  hasSeasonalItems: boolean;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  isCounterMode: boolean;
  setCounterMode: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  addItem: (item: MenuItem, variant?: VadaPavVariant, silent?: boolean) => void;
  addItemsBatch: (entries: { itemId: string; variant?: VadaPavVariant }[], label?: string) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  getItemQuantity: (itemId: string, variant?: VadaPavVariant) => number;
  clearSlip: () => void;
}

const STORAGE_KEY = 'aryas_order_slip_v1';

const OrderSlipContext = createContext<OrderSlipContextValue | undefined>(undefined);

const makeKey = (itemId: string, variant?: VadaPavVariant) =>
  variant ? `${itemId}:${variant}` : itemId;

export const OrderSlipProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<OrderSlipItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isCounterMode, setCounterMode] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const addItem = useCallback(
    (item: MenuItem, variant?: VadaPavVariant, silent?: boolean) => {
      const appliedVariant = item.variants ? variant ?? 'classic' : undefined;
      const key = makeKey(item.id, appliedVariant);
      const unitPrice = getItemPrice(item, appliedVariant);

      setItems((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
          );
        }
        return [
          ...prev,
          {
            key,
            itemId: item.id,
            name: item.name,
            price: unitPrice,
            priceLabel: item.priceLabel,
            isSeasonal: item.isSeasonal,
            variant: appliedVariant,
            quantity: 1,
            image: item.image,
          },
        ];
      });

      if (!silent) {
        const suffix = appliedVariant ? ` (${appliedVariant === 'crispy' ? 'Crispy' : 'Classic'})` : '';
        showToast(`Added ${item.name}${suffix} to Order Slip`);
      }
    },
    [showToast]
  );

  const addItemsBatch = useCallback(
    (entries: { itemId: string; variant?: VadaPavVariant }[], label?: string) => {
      setItems((prev) => {
        const next = [...prev];
        for (const entry of entries) {
          const item = getMenuItemById(entry.itemId);
          if (!item) continue;
          const appliedVariant = item.variants ? entry.variant ?? 'classic' : undefined;
          const key = makeKey(item.id, appliedVariant);
          const unitPrice = getItemPrice(item, appliedVariant);
          const idx = next.findIndex((i) => i.key === key);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({
              key,
              itemId: item.id,
              name: item.name,
              price: unitPrice,
              priceLabel: item.priceLabel,
              isSeasonal: item.isSeasonal,
              variant: appliedVariant,
              quantity: 1,
              image: item.image,
            });
          }
        }
        return next;
      });
      showToast(label ? `Added ${label} to Order Slip!` : `Added combo to Order Slip!`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const getItemQuantity = useCallback(
    (itemId: string, variant?: VadaPavVariant) => {
      const key = makeKey(itemId, variant);
      return items.find((entry) => entry.key === key)?.quantity ?? 0;
    },
    [items]
  );

  const clearSlip = useCallback(() => {
    setItems([]);
    showToast('Order Slip cleared');
  }, [showToast]);

  const { totalCount, totalAmount, hasSeasonalItems } = useMemo(() => {
    let count = 0;
    let amount = 0;
    let seasonal = false;
    for (const item of items) {
      count += item.quantity;
      if (item.isSeasonal || item.price === null) {
        seasonal = true;
      } else {
        amount += item.price * item.quantity;
      }
    }
    return { totalCount: count, totalAmount: amount, hasSeasonalItems: seasonal };
  }, [items]);

  return (
    <OrderSlipContext.Provider
      value={{
        items,
        totalCount,
        totalAmount,
        hasSeasonalItems,
        isDrawerOpen,
        setDrawerOpen,
        isCounterMode,
        setCounterMode,
        toastMessage,
        showToast,
        addItem,
        addItemsBatch,
        updateQuantity,
        removeItem,
        getItemQuantity,
        clearSlip,
      }}
    >
      {children}
    </OrderSlipContext.Provider>
  );
};

export function useOrderSlip() {
  const ctx = useContext(OrderSlipContext);
  if (!ctx) throw new Error('useOrderSlip must be used inside OrderSlipProvider');
  return ctx;
}
