"use client";

import { useEffect, useRef } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const segment = (value: number, start: number, end: number) =>
  clamp((value - start) / (end - start));

/**
 * Scroll-driven ARCHIVES. entrance. The same progress value drives every
 * visual property, so scrolling upward naturally reverses the whole sequence.
 */
export function ArchivesEntrance() {
  const sectionRef = useRef<HTMLElement>(null);
  const modelRef = useRef<HTMLElement>(null);
  const ModelViewer = "model-viewer" as any;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Load Google's lightweight glTF web component once; the model itself is local.
    if (!document.querySelector('script[data-archives-model-viewer]')) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
      script.dataset.archivesModelViewer = "true";
      document.head.appendChild(script);
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      section.dataset.reducedMotion = "true";
      return;
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const travel = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = clamp(-rect.top / travel);

        const approach = segment(progress, 0.08, 0.43);
        const doors = segment(progress, 0.25, 0.48);
        const flashIn = segment(progress, 0.43, 0.565);
        const flashOut = 1 - segment(progress, 0.585, 0.735);
        const flash = flashIn * flashOut;
        const sceneFade = segment(progress, 0.59, 0.75);
        const logoFade = 1 - segment(progress, 0.25, 0.42);
        const reveal = segment(progress, 0.59, 0.79);

        section.style.setProperty("--progress", progress.toFixed(4));
        section.style.setProperty("--zoom", (1 + approach * 1.18).toFixed(4));
        section.style.setProperty("--lift", `${(-approach * 3.5).toFixed(2)}vh`);
        section.style.setProperty("--door-angle", `${doors * 112}deg`);
        section.style.setProperty("--door-left-angle", `${-doors * 112}deg`);
        section.style.setProperty("--flash", flash.toFixed(4));
        section.style.setProperty("--scene-opacity", (1 - sceneFade).toFixed(4));
        section.style.setProperty("--logo-opacity", logoFade.toFixed(4));
        section.style.setProperty("--reveal-opacity", reveal.toFixed(4));
        section.style.setProperty("--interior-light", (0.35 + approach * 0.65).toFixed(4));
        // model-viewer camera orbit is driven by the same scroll progress.
        // The percentage radius is relative to the model's automatically fitted bounds.
        const viewer = modelRef.current as (HTMLElement & { cameraOrbit?: string }) | null;
        if (viewer) {
          const theta = -4 + approach * 2.5;
          const phi = 76 - approach * 9;
          const radius = 100 - approach * 56;
          viewer.cameraOrbit = `${theta}deg ${phi}deg ${radius}%`;
        }
      });
    };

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
    <section
      ref={sectionRef}
      className="archives-entrance"
      aria-label="Enter the ARCHIVES. store"
    >
      <div className="archives-entrance__sticky">
        <div className="archives-entrance__world" aria-hidden="true">
          <div className="archives-model-stage">
            <ModelViewer
              ref={modelRef as any}
              className="archives-model-viewer"
              src="/jeans_storefront.glb"
              alt="Three-dimensional ARCHIVES. boutique storefront"
              camera-orbit="-4deg 76deg 100%"
              camera-target="auto auto auto"
              field-of-view="32deg"
              interpolation-decay="80"
              interaction-prompt="none"
              loading="eager"
              reveal="auto"
              shadow-intensity="1.1"
              exposure="1.05"
              tone-mapping="commerce"
              disable-zoom
              disable-pan
              disable-tap
              environment-image="neutral"
              style={{ width: "100%", height: "100%", background: "transparent" }}
            />
            <div className="archives-model-sign">
              <span className="archives-model-sign__word">ARCHIVES<span>.</span></span>
              <span className="archives-model-sign__sub">THE DENIM HOUSE</span>
            </div>
            <div className="archives-model-caption">
              <span>THE ARCHIVES HOUSE</span>
              <span>SCROLL TO ENTER <b>↓</b></span>
            </div>
          </div>
        </div>
        <div className="archives-entrance__reveal" aria-hidden="true">
          <div className="archives-entrance__reveal-copy">
            <span>ARCHIVES. — NEW SEASON</span>
            <strong>The art of<br /><em>everyday wear.</em></strong>
            <small>DISCOVER THE COLLECTION</small>
          </div>
        </div>
        <div className="archives-entrance__flash" />
        <div className="archives-entrance__hint">
          <span>AN EXPERIENCE IN FORM</span>
          <span>01 — 04</span>
        </div>
      </div>
    </section>
  );
}
