/**
 * useIsomorphicLayoutEffect — useLayoutEffect w przeglądarce, useEffect na serwerze.
 * Dzięki wersji „layout" efekt (np. start shadera) odpala się PRZED pierwszym
 * odmalowaniem, więc canvas jest widoczny od razu, bez pustej luki i „wskakiwania".
 * Na serwerze spada do useEffect, żeby uniknąć ostrzeżenia React w SSR.
 */
import { useEffect, useLayoutEffect } from "react";

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
