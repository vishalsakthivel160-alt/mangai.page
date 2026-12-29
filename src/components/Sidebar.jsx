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

export default function Sidebar({
  profile,
  navItems,
  activeSection,
  activeSub,
  openGroups,
  onToggleGroup
}) {
  return (
    <aside className="sidebar" aria-label="Profile sidebar">
      <div className="profile-block">
        <div className="portrait-frame" aria-label={`${profile.name} portrait placeholder`}>
          {profile.monogram}
        </div>
        <h1 className="profile-name">{profile.name}</h1>
        <p className="profile-role">{profile.role}</p>
        <p className="profile-bio">{profile.bio}</p>
      </div>

      <nav className="side-nav" id="sideNav" aria-label="Primary portfolio sections">
        {navItems.map((item) => {
          if (item.type === "link") {
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "active" : ""}
              >
                <span className="nav-index">{item.index}</span>
                {item.label}
              </a>
            );
          }

          const isOpen = Boolean(openGroups[item.key]);
          const isActive = activeSection === item.id;
          return (
            <div key={item.key} className={`nav-group${isOpen ? " open" : ""}`} data-group={item.key}>
              <button
                type="button"
                className={`nav-group-toggle${isActive ? " active" : ""}`}
                aria-expanded={isOpen ? "true" : "false"}
                aria-controls={`side-${item.key}-sub`}
                onClick={() => onToggleGroup(item.key, item.id)}
              >
                <span className="nav-index">{item.index}</span>
                <span className="nav-label">{item.label}</span>
                <ChevronIcon />
              </button>
              <div className="nav-subwrap" id={`side-${item.key}-sub`}>
                <div className="nav-sublist">
                  {item.children.map((sub) => (
                    <a
                      key={sub.id}
                      href={`#${sub.id}`}
                      className={activeSub === sub.id ? "sub-active" : ""}
                    >
                      {sub.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="cv-actions">
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Open CV
          </a>
          <a
            href={profile.cvUrl}
            download={profile.cvDownloadName}
            className="btn-primary"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV (PDF)
          </a>
        </div>
      </div>
    </aside>
  );
}
