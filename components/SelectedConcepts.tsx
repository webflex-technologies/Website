"use client";
import { useEffect, useState } from "react";
import { concepts, type ConceptItem } from "@/lib/data";

function ConceptCard({
  item,
  index,
  variant,
  onOpen,
}: {
  item: ConceptItem;
  index: number;
  variant: "featured" | "medium" | "gallery";
  onOpen: (i: number) => void;
}) {
  return (
    <article className={`concept-card concept-${variant}`}>
      <button
        type="button"
        className="concept-trigger"
        onClick={() => onOpen(index)}
        aria-label={`View Concept: ${item.title}`}
      >
        <div className="concept-media">
          <img src={item.image} alt={`${item.title} — ${item.category} concept design`} loading={index === 0 ? "eager" : "lazy"} />
        </div>
        <div className="concept-body">
          <div className="concept-meta">
            <span className="concept-badge">Concept Design</span>
            <span className="concept-cat">{item.category}</span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <span className="concept-cta">
            View Concept
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 8h9m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </button>
    </article>
  );
}

export default function SelectedConcepts() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? null : (i + 1) % concepts.length));
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? null : (i - 1 + concepts.length) % concepts.length));
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  const active = activeIndex !== null ? concepts[activeIndex] : null;

  return (
    <>
      <div className="concepts-editorial">
        <ConceptCard item={concepts[0]} index={0} variant="featured" onOpen={setActiveIndex} />
        <div className="concepts-medium-row">
          <ConceptCard item={concepts[1]} index={1} variant="medium" onOpen={setActiveIndex} />
          <ConceptCard item={concepts[2]} index={2} variant="medium" onOpen={setActiveIndex} />
        </div>
      </div>

      <div className="concepts-gallery" aria-label="More concept designs">
        {concepts.slice(3).map((item, idx) => (
          <ConceptCard key={item.title} item={item} index={idx + 3} variant="gallery" onOpen={setActiveIndex} />
        ))}
      </div>

      {active && activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top">
              <div className="concept-meta">
                <span className="concept-badge">Concept Design</span>
                <span className="concept-cat">{active.category}</span>
              </div>
              <button type="button" className="lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close preview">
                Close
              </button>
            </div>

            <div className="lightbox-media">
              <img src={active.image} alt={`${active.title} — ${active.category} concept design`} />
            </div>

            <div className="lightbox-footer">
              <div>
                <h3 id="lightbox-title">{active.title}</h3>
                <p>{active.description}</p>
              </div>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="lightbox-step"
                  onClick={() => setActiveIndex((activeIndex - 1 + concepts.length) % concepts.length)}
                  aria-label="Previous concept"
                >
                  Prev
                </button>
                <span className="lightbox-count">{activeIndex + 1} / {concepts.length}</span>
                <button
                  type="button"
                  className="lightbox-step"
                  onClick={() => setActiveIndex((activeIndex + 1) % concepts.length)}
                  aria-label="Next concept"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
