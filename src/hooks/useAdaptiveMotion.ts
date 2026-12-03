"use client";

import { useEffect, useState } from "react";

export interface AdaptiveMotionState {
  isMobile: boolean;
  isFinePointer: boolean;
  prefersReducedMotion: boolean;
  enableRichMotion: boolean;
}

export function useAdaptiveMotion(): AdaptiveMotionState {
  const [state, setState] = useState<AdaptiveMotionState>({
    isMobile: false,
    isFinePointer: true,
    prefersReducedMotion: false,
    enableRichMotion: true,
  });

  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 767px)");
    const pointerMq = window.matchMedia("(pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const isMobile = mobileMq.matches;
      const isFinePointer = pointerMq.matches;
      const prefersReducedMotion = reducedMq.matches;

      setState({
        isMobile,
        isFinePointer,
        prefersReducedMotion,
        enableRichMotion: !prefersReducedMotion,
      });
    };

    update();
    mobileMq.addEventListener("change", update);
    pointerMq.addEventListener("change", update);
    reducedMq.addEventListener("change", update);

    return () => {
      mobileMq.removeEventListener("change", update);
      pointerMq.removeEventListener("change", update);
      reducedMq.removeEventListener("change", update);
    };
  }, []);

  return state;
}
