"use client";

import { useEffect } from "react";

export const useCursorGlow = (): void => {
  useEffect(() => {
    const root = document.documentElement;
    const updateCursor = (event: MouseEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", updateCursor);
    return () => window.removeEventListener("mousemove", updateCursor);
  }, []);
};
