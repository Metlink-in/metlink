'use client';

import { useSyncExternalStore } from 'react';

const INR_BUDGETS = ['₹30K – ₹50K', '₹50K – ₹1L', '₹1L – ₹5L', '₹5L – ₹20L', '₹20L – ₹50L', '₹50L+'];
const USD_BUDGETS = ['$500 – $1K', '$1K – $5K', '$5K – $20K', '$20K – $50K', '$50K – $150K', '$150K+'];

/**
 * Budget options in ₹ by default (our primary market); switches to $ once
 * mounted if the visitor's browser locale looks like en-US. The server snapshot
 * is the ₹ list, so hydration always matches and any swap happens afterwards.
 */
const subscribe = () => () => {};
const isUsLocale = () => [navigator.language, ...(navigator.languages ?? [])].some(l => /-US$/i.test(l));

export function useBudgetOptions(): string[] {
  return useSyncExternalStore(subscribe, isUsLocale, () => false) ? USD_BUDGETS : INR_BUDGETS;
}
