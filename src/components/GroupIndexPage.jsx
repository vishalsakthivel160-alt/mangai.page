import React from "react";
import { decodeLabel } from "../pageRouter.js";

export default function GroupIndexPage({ group, overviewHtml, onNavigate }) {
  function handleOverviewClick(e) {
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
    <section className="section page-single" id={group.id}>
      <span className="section-eyebrow">
        {group.index} &mdash; Overview
      </span>
      <h2 className="section-title">{decodeLabel(group.label)}</h2>
      <p className="body-prose">
        Select any section below to open it on its own page.
      </p>

      <div className="group-index-grid">
        {group.children.map((child, idx) => (
          <div key={child.id} className="group-index-card-wrap">
            <button
              type="button"
              className="group-index-card"
              onClick={() => onNavigate(group.id, child.id)}
            >
              <span className="group-index-num">{String(idx + 1).padStart(2, "0")}</span>
              <span className="group-index-title">{decodeLabel(child.label)}</span>
              <span className="group-index-arrow" aria-hidden="true">
                Open page &rarr;
              </span>
            </button>
            {child.children && child.children.length > 0 && (
              <div className="group-index-sublinks" aria-label={`${decodeLabel(child.label)} sub-sections`}>
                {child.children.map((nested) => (
                  <button
                    key={nested.id}
                    type="button"
                    className="group-index-sublink"
                    onClick={() => onNavigate(group.id, nested.id)}
                  >
                    {decodeLabel(nested.label)} &rarr;
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {overviewHtml && (
        <div
          className="group-overview-extra"
          onClick={handleOverviewClick}
          dangerouslySetInnerHTML={{ __html: overviewHtml }}
        />
      )}
    </section>
  );
}
