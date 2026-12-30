import React, { useEffect, useRef } from "react";
import { decodeLabel, formatHashRoute } from "../pageRouter.js";

function ChevronDown() {
  return (
    <svg
      className="top-chevron"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function TopNav({
  profile,
  navItems,
  route,
  openDropdown,
  setOpenDropdown,
  onNavigate
}) {
  const navRef = useRef(null);
  const closeTimerRef = useRef(null);

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function handleGroupEnter(key) {
    clearCloseTimer();
    setOpenDropdown(key);
  }

  function handleGroupLeave() {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  }

  useEffect(() => {
    function handleOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        clearCloseTimer();
        setOpenDropdown(null);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") {
        clearCloseTimer();
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [setOpenDropdown]);

  function go(e, section, sub = null) {
    e.preventDefault();
    clearCloseTimer();
    setOpenDropdown(null);
    onNavigate(section, sub);
  }

  return (
    <header className="top-header" ref={navRef} aria-label="Primary navigation">
      <div className="top-header-inner">
        <a
          href={formatHashRoute("about", null)}
          className="top-brand"
          onClick={(e) => go(e, "about", null)}
        >
          <span className="mobile-monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="top-brand-text">{profile.name}</span>
        </a>

        <nav className="top-nav" aria-label="Primary portfolio sections">
          {navItems.map((item) => {
            if (item.type === "link") {
              return (
                <a
                  key={item.id}
                  href={formatHashRoute(item.id, null)}
                  className={`top-nav-link${route.section === item.id ? " active" : ""}`}
                  onMouseEnter={() => {
                    clearCloseTimer();
                    setOpenDropdown(null);
                  }}
                  onClick={(e) => go(e, item.id, null)}
                >
                  {decodeLabel(item.label)}
                </a>
              );
            }

            const isOpen = openDropdown === item.key;
            const isActive = route.section === item.id;
            return (
              <div
                key={item.key}
                className={`top-nav-group${isOpen ? " open" : ""}`}
                onMouseEnter={() => handleGroupEnter(item.key)}
                onMouseLeave={handleGroupLeave}
              >
                <button
                  type="button"
                  className={`top-nav-toggle${isActive ? " active" : ""}`}
                  aria-expanded={isOpen ? "true" : "false"}
                  aria-controls={`top-${item.key}-menu`}
                  onClick={() => {
                    clearCloseTimer();
                    setOpenDropdown(isOpen ? null : item.key);
                  }}
                >
                  <span>{decodeLabel(item.label)}</span>
                  <ChevronDown />
                </button>
                <div
                  className="top-dropdown"
                  id={`top-${item.key}-menu`}
                  role="menu"
                >
                  <a
                    href={formatHashRoute(item.id, null)}
                    className={`top-dropdown-overview${isActive && !route.sub ? " sub-active" : ""}`}
                    onClick={(e) => go(e, item.id, null)}
                  >
                    All {decodeLabel(item.label)}
                  </a>
                  {item.children.map((sub) => (
                    <React.Fragment key={sub.id}>
                      <a
                        href={formatHashRoute(item.id, sub.id)}
                        className={`${sub.children ? "top-dropdown-parent " : ""}${route.sub === sub.id ? "sub-active" : ""}`.trim()}
                        onClick={(e) => go(e, item.id, sub.id)}
                      >
                        {decodeLabel(sub.label)}
                      </a>
                      {sub.children && sub.children.length > 0 && (
                        <div className="top-dropdown-nested" role="group" aria-label={decodeLabel(sub.label)}>
                          {sub.children.map((nested) => (
                            <a
                              key={nested.id}
                              href={formatHashRoute(item.id, nested.id)}
                              className={`top-dropdown-sub${route.sub === nested.id ? " sub-active" : ""}`}
                              onClick={(e) => go(e, item.id, nested.id)}
                            >
                              {decodeLabel(nested.label)}
                            </a>
                          ))}
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="top-cv-actions">
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary top-cv-btn"
          >
            Open CV
          </a>
          <a
            href={profile.cvUrl}
            download={profile.cvDownloadName}
            className="btn-primary top-cv-btn"
          >
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}
