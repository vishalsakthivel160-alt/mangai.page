import React from "react";
import { decodeLabel, formatHashRoute } from "../pageRouter.js";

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
  route,
  openGroups,
  onToggleGroup,
  onNavigate
}) {
  function go(e, section, sub = null) {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(section, sub);
  }

  return (
    <>
      <header className="mobile-header" aria-label="Mobile Navigation">
        <a
          href={formatHashRoute("about", null)}
          className="mobile-brand"
          onClick={(e) => go(e, "about", null)}
        >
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
                  href={formatHashRoute(item.id, null)}
                  className={route.section === item.id ? "active" : ""}
                  onClick={(e) => go(e, item.id, null)}
                >
                  {item.index}. {decodeLabel(item.label)}
                </a>
              );
            }

            const isOpen = Boolean(openGroups[item.key]);
            const isActive = route.section === item.id;
            return (
              <div key={item.key} className={`nav-group${isOpen ? " open" : ""}`}>
                <button
                  type="button"
                  className={`nav-group-toggle${isActive ? " active" : ""}`}
                  aria-expanded={isOpen ? "true" : "false"}
                  aria-controls={`drawer-${item.key}-sub`}
                  onClick={() => onToggleGroup(item.key)}
                >
                  <span className="nav-label">
                    {item.index}. {decodeLabel(item.label)}
                  </span>
                  <ChevronIcon />
                </button>
                <div className="nav-subwrap" id={`drawer-${item.key}-sub`}>
                  <div className="nav-sublist">
                    <a
                      href={formatHashRoute(item.id, null)}
                      className={isActive && !route.sub ? "sub-active" : ""}
                      onClick={(e) => go(e, item.id, null)}
                    >
                      All {decodeLabel(item.label)}
                    </a>
                    {item.children.map((sub) => (
                      <React.Fragment key={sub.id}>
                        <a
                          href={formatHashRoute(item.id, sub.id)}
                          className={`${sub.children ? "nav-sub-parent " : ""}${route.sub === sub.id ? "sub-active" : ""}`.trim()}
                          onClick={(e) => go(e, item.id, sub.id)}
                        >
                          {decodeLabel(sub.label)}
                        </a>
                        {sub.children && sub.children.length > 0 && (
                          <div className="nav-sublist-nested">
                            {sub.children.map((nested) => (
                              <a
                                key={nested.id}
                                href={formatHashRoute(item.id, nested.id)}
                                className={route.sub === nested.id ? "sub-active" : ""}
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
              </div>
            );
          })}
        </div>
      </nav>
    </>
  );
}
