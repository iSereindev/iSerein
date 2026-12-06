"use client";

import { useEffect, useRef } from "react";

export default function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const root = document.documentElement;
        const available = root.scrollHeight - window.innerHeight;
        const progress =
          available > 0
            ? Math.min(100, Math.max(0, (window.scrollY / available) * 100))
            : 100;

        if (bar.current) {
          bar.current.style.transform = `scaleX(${progress / 100})`;
        }
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px]"
    >
      <div
        ref={bar}
        className="h-full w-full origin-left bg-[#A8896F]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
