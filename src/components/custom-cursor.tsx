"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const dot = document.querySelector(".cursor-dot") as HTMLDivElement;
    const outline = document.querySelector(".cursor-outline") as HTMLDivElement;

    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      if (dot && outline) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        outline.style.left = `${e.clientX}px`;
        outline.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.getAttribute("role") === "button" ||
        target.classList.contains("hover-trigger")
      ) {
        setIsHovering(true);
        if (dot) dot.classList.add("hovering");
        if (outline) outline.classList.add("hovering");
      } else {
        setIsHovering(false);
        if (dot) dot.classList.remove("hovering");
        if (outline) outline.classList.remove("hovering");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      <div className="cursor-dot" />
      <div className="cursor-outline" />
    </>
  );
}
