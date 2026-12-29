import React, { useEffect, useMemo, useState } from "react";
import fallbackData from "./portfolioData.json";
import MobileHeader from "./components/MobileHeader.jsx";
import Sidebar from "./components/Sidebar.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import LightboxModal from "./components/LightboxModal.jsx";

const CONTENT_SECTIONS = ["about", "job-history", "education", "publications", "awards", "skills"];

export default function App() {
  const [data, setData] = useState(fallbackData);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [activeSub, setActiveSub] = useState("");
  const [openGroups, setOpenGroups] = useState({});
  const [lightboxItem, setLightboxItem] = useState(null);

  // Hydrate latest data from Node.js Express API
  useEffect(() => {
    let cancelled = false;
    fetch("/api/portfolio")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json && json.sections && json.navItems) {
          setData(json);
        }
      })
      .catch(() => {
        // Keep bundled fallback data if running Vite standalone without API
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Lock body scroll when mobile drawer or lightbox modal is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen || lightboxItem ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, lightboxItem]);

  const subIds = useMemo(() => {
    const ids = [];
    for (const item of data.navItems) {
      if (item.type === "group") {
        for (const c of item.children) ids.push(c.id);
      }
    }
    return ids;
  }, [data.navItems]);

  // Scroll-spy for top-level sections and sidebar sub-headings
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const topObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    const allTopIds = [...CONTENT_SECTIONS, "contact"];
    allTopIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) topObserver.observe(el);
    });

    const subObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSub(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    subIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) subObserver.observe(el);
    });

    return () => {
      topObserver.disconnect();
      subObserver.disconnect();
    };
  }, [subIds, data]);

  function handleToggleGroup(groupKey, sectionId) {
    setOpenGroups((prev) => {
      const willOpen = !prev[groupKey];
      if (willOpen && sectionId) {
        const target = document.getElementById(sectionId);
        if (target) {
          requestAnimationFrame(() => {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }
      return { ...prev, [groupKey]: willOpen };
    });
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <MobileHeader
        profile={data.profile}
        navItems={data.navItems}
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
        activeSection={activeSection}
        activeSub={activeSub}
        openGroups={openGroups}
        onToggleGroup={handleToggleGroup}
      />

      <div className="shell">
        <Sidebar
          profile={data.profile}
          navItems={data.navItems}
          activeSection={activeSection}
          activeSub={activeSub}
          openGroups={openGroups}
          onToggleGroup={handleToggleGroup}
        />

        <main className="main-content" id="main">
          <div className="content-container">
            {CONTENT_SECTIONS.map((id) => (
              <PortfolioSection
                key={id}
                id={id}
                html={data.sections[id] || ""}
                onOpenLightbox={setLightboxItem}
              />
            ))}
            <ContactSection />
          </div>
        </main>
      </div>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
