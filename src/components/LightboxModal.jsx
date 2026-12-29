import React, { useEffect } from "react";

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightboxTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-head">
          <h3 id="lightboxTitle">{item.title || "Preview"}</h3>
          <button
            type="button"
            className="drawer-close"
            aria-label="Close preview"
            onClick={onClose}
          >
            &times;
          </button>
        </div>
        <div className="modal-body">
          <img src={item.src} alt={item.title || "Preview"} />
        </div>
      </div>
    </div>
  );
}
