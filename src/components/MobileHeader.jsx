import React from "react";

function ChevronIcon() {
  return (
    <svg
      className="nav-chevron"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export default function MobileHeader({
  profile,
  navItems,
  drawerOpen,
  setDrawerOpen,
  activeSection,
  activeSub,
  openGroups,
  onToggleGroup
}) {
  return (
    <>
      <header className="mobile-header" aria-label="Mobile Navigation">
        <a href="#about" className="mobile-brand">
          <span className="mobile-monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <span className="mobile-brand-text">{profile.name}</span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen ? "true" : "false"}
          aria-controls="mobileDrawer"
          onClick={() => setDrawerOpen(true)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </header>

      <div
        className={`drawer-backdrop${drawerOpen ? " open" : ""}`}
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
      />

      <nav
        className={`mobile-drawer${drawerOpen ? " open" : ""}`}
        id="mobileDrawer"
        aria-label="Section navigation"
      >
        <div className="drawer-head">
          <h2 className="drawer-title">Navigation</h2>
          <button
            className="drawer-close"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
          >
            &times;
          </button>
        </div>

        <div className="drawer-nav">
          {navItems.map((item) => {
            if (item.type === "link") {
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "active" : ""}
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.index}. {item.label}
                </a>
              );
            }

            const isOpen = Boolean(openGroups[item.key]);
            const isActive = activeSection === item.id;
            return (
              <div key={item.key} className={`nav-group${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className={`nav-group-toggle${isActive ? " active" : ""}`}
                  aria-expanded={isOpen ? "true" : "false"}
                  aria-controls={`drawer-${item.key}-sub`}
                  onClick={() => onToggleGroup(item.key, item.id)}
                >
                  <span className="nav-label">
                    {item.index}. {item.label}
                  </span>
                  <ChevronIcon />
                </button>
                <div className="nav-subwrap" id={`drawer-${item.key}-sub`}>
                  <div className="nav-sublist">
                    {item.children.map((sub) => (
                      <a
                        key={sub.id}
                        href={`#${sub.id}`}
                        className={activeSub === sub.id ? "sub-active" : ""}
                        onClick={() => setDrawerOpen(false)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </nav>
    </>
  );
}
