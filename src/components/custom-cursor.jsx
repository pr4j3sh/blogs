"use client";

import { useEffect } from "react";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], input, textarea, select, label, summary";

export default function CustomCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reduceMotion.matches) {
      return undefined;
    }

    const dot = document.createElement("div");
    const ring = document.createElement("div");
    dot.className = "cursor-dot";
    ring.className = "cursor-ring";
    document.body.append(dot, ring);
    document.body.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = window.requestAnimationFrame(render);
    };

    const show = () => {
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
    };

    const hide = () => {
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    };

    const onMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      const interactive = event.target.closest(INTERACTIVE_SELECTOR);
      dot.classList.toggle("is-interactive", Boolean(interactive));
      ring.classList.toggle("is-interactive", Boolean(interactive));
      show();
    };

    const onLeave = () => hide();
    const onDown = () => {
      dot.style.transform += " scale(0.75)";
      ring.style.transform += " scale(0.92)";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", show, { passive: true });
    raf = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", show);
      dot.remove();
      ring.remove();
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  return null;
}
