/**
 * useShaderCanvas — ref do <canvas data-shader="...">, którego shaderem zarządza
 * samodzielny silnik z public/shaders.js (ładowany beforeInteractive).
 *
 * Przy twardym wejściu canvas jest już odpalony przez boot na DOMContentLoaded
 * (przed hydracją). Ten hook tylko:
 *  - woła __bootShaders() przy montażu, żeby ożywić canvasy dorysowane w nawigacji SPA,
 *  - sprząta (destroy) przy odmontowaniu.
 * Parametry shadera przekazuje się przez atrybuty data-* na <canvas>.
 */
import { useRef } from "react";
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect";

declare global {
  interface Window {
    __bootShaders?: () => void;
  }
  interface HTMLCanvasElement {
    __shaderStarted?: boolean;
    __shaderCtrl?: { destroy: () => void } | null;
  }
}

export function useShaderCanvas<T extends HTMLCanvasElement = HTMLCanvasElement>() {
  const ref = useRef<T>(null);
  useIsomorphicLayoutEffect(() => {
    const c = ref.current;
    window.__bootShaders?.();
    return () => {
      if (c && c.__shaderCtrl) {
        c.__shaderCtrl.destroy();
        c.__shaderCtrl = null;
        c.__shaderStarted = false;
      }
    };
  }, []);
  return ref;
}
