"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const isMobileRef = useRef(true);
  const positionRef = useRef({ x: 0, y: 0 });
  const currentPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | undefined>(undefined);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    const checkMobile = () => {
      const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
      const isTablet = window.matchMedia("(max-width: 1024px)").matches;
      isMobileRef.current = isTouchDevice || isTablet;
      
      const cursor = cursorRef.current;
      if (cursor) {
        cursor.style.display = isMobileRef.current ? "none" : "block";
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const cursor = cursorRef.current;
    if (cursor) {
      cursor.style.display = isMobileRef.current ? "none" : "block";
    }

    if (isMobileRef.current) return () => {
      window.removeEventListener("resize", checkMobile);
    };

    const moveCursor = (e: MouseEvent) => {
      positionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.getAttribute("role") === "button" ||
        target.classList.contains("hover-trigger") ||
        target.classList.contains("cursor-pointer");

      isHoveringRef.current = !!isInteractive;
      
      if (cursor) {
        if (isInteractive) {
          cursor.classList.add("hovering");
        } else {
          cursor.classList.remove("hovering");
        }
      }
    };

    const animate = () => {
      const dx = positionRef.current.x - currentPosRef.current.x;
      const dy = positionRef.current.y - currentPosRef.current.y;
      
      const ease = 0.15;
      currentPosRef.current.x += dx * ease;
      currentPosRef.current.y += dy * ease;

      if (cursor) {
        cursor.style.left = `${currentPosRef.current.x}px`;
        cursor.style.top = `${currentPosRef.current.y}px`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    animate();

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-window-cursor"
      style={{ display: "none" }}
    />
  );
}
