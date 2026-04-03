"use client";

import { ReactNode, useEffect } from "react";
import { CustomCursor } from "@/components/custom-cursor";

interface LayoutClientProps {
  children: ReactNode;
}

export function LayoutClient({ children }: LayoutClientProps) {
  useEffect(() => {
    // Import Lenis for smooth scrolling
    const initLenis = async () => {
      const Lenis = (await import("lenis")).default;
      
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    };

    initLenis();
  }, []);

  return (
    <>
      <CustomCursor />
      {children}
    </>
  );
}
