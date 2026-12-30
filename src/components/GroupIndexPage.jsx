import React from "react";
import { decodeLabel } from "../pageRouter.js";

export default function GroupIndexPage({ group, onNavigate }) {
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
          <button
            key={child.id}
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
        ))}
      </div>
    </section>
  );
}
