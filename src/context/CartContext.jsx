import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { courses, findCourseByIdOrSlug } from '../data/courses';
import { computeCartTotals } from '../data/pricingConfig';
import { CartContext } from './useCart';

const CART_STORAGE_KEY = 'risnext_cart_v1';

function loadInitialCartIds() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id) => Boolean(findCourseByIdOrSlug(id))))];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartIds, setCartIds] = useState(() => loadInitialCartIds());

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartIds));
    } catch {
      // ignore quota/private-mode errors
    }
  }, [cartIds]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = (e) => {
      if (e.key === CART_STORAGE_KEY) {
        setCartIds(loadInitialCartIds());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addToCart = useCallback((courseOrId) => {
    const id = typeof courseOrId === 'string' ? courseOrId : courseOrId?.id;
    if (!id || !courses.some((c) => c.id === id)) return false;
    setCartIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    return true;
  }, []);

  const removeFromCart = useCallback((courseId) => {
    setCartIds((prev) => prev.filter((id) => id !== courseId));
  }, []);

  const clearCart = useCallback(() => {
    setCartIds([]);
  }, []);

  const isInCart = useCallback((courseId) => cartIds.includes(courseId), [cartIds]);

  const cartCourses = useMemo(
    () => cartIds.map((id) => courses.find((c) => c.id === id)).filter(Boolean),
    [cartIds]
  );

  const summary = useMemo(() => computeCartTotals(cartCourses), [cartCourses]);

  const value = useMemo(
    () => ({
      cartIds,
      cartItems: summary.items,
      cartCount: summary.items.length,
      subtotal: summary.subtotal,
      totalDiscount: summary.totalDiscount,
      grandTotal: summary.grandTotal,
      discountPercent: summary.discountPercent,
      addToCart,
      removeFromCart,
      clearCart,
      isInCart,
    }),
    [cartIds, summary, addToCart, removeFromCart, clearCart, isInCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
