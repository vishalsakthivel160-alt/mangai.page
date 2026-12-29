import React from "react";

export default function PortfolioSection({ id, html, onOpenLightbox }) {
  function handleClick(e) {
    const trigger = e.target.closest?.(".lightbox-trigger");
    if (!trigger) return;
    e.preventDefault();
    const src = trigger.getAttribute("data-src");
    const title = trigger.getAttribute("data-title") || "Preview";
    if (src) onOpenLightbox({ src, title });
  }

  return (
    <section
      id={id}
      className="section reveal"
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
