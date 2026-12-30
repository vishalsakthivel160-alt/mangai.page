import React from "react";
import { decodeLabel } from "../pageRouter.js";

export default function PortfolioSection({
  id,
  html,
  breadcrumb,
  onNavigate,
  onOpenLightbox
}) {
  function handleClick(e) {
    const trigger = e.target.closest?.(".lightbox-trigger");
    if (trigger) {
      e.preventDefault();
      const src = trigger.getAttribute("data-src");
      const title = trigger.getAttribute("data-title") || "Preview";
      if (src) onOpenLightbox({ src, title });
      return;
    }

    const link = e.target.closest?.("a[href^='#']");
    if (link) {
      const targetId = link.getAttribute("href").slice(1);
      if (targetId && targetId !== "main") {
        e.preventDefault();
        onNavigate(targetId);
      }
    }
  }

  return (
    <section
      id={id}
      className="section page-single"
      onClick={handleClick}
    >
      {breadcrumb && (
        <nav className="page-breadcrumb" aria-label="Breadcrumb">
          <button
            type="button"
            className="breadcrumb-link"
            onClick={() => onNavigate(breadcrumb.parentId)}
          >
            {decodeLabel(breadcrumb.parentLabel)}
          </button>
          {breadcrumb.midId && (
            <>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              <button
                type="button"
                className="breadcrumb-link"
                onClick={() => onNavigate(breadcrumb.parentId, breadcrumb.midId)}
              >
                {decodeLabel(breadcrumb.midLabel)}
              </button>
            </>
          )}
          <span className="breadcrumb-sep" aria-hidden="true">/</span>
          <span className="breadcrumb-current">{decodeLabel(breadcrumb.currentLabel)}</span>
        </nav>
      )}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}
