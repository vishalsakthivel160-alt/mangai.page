import React, { useCallback, useEffect, useMemo, useState } from "react";
import fallbackData from "./portfolioData.json";
import {
  buildRouteLookup,
  extractSubPages,
  findChildMeta,
  formatHashRoute,
  parseHashRoute
} from "./pageRouter.js";
import MobileHeader from "./components/MobileHeader.jsx";
import TopNav from "./components/TopNav.jsx";
import ProfileHero from "./components/ProfileHero.jsx";
import GroupIndexPage from "./components/GroupIndexPage.jsx";
import PortfolioSection from "./components/PortfolioSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import LightboxModal from "./components/LightboxModal.jsx";

export default function App() {
  const [data, setData] = useState(fallbackData);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState({});
  const [openDropdown, setOpenDropdown] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [route, setRoute] = useState(() =>
    parseHashRoute(window.location.hash, fallbackData.navItems)
  );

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

  // Build route lookup & split each group section into individual sub-page HTML chunks
  const routeLookup = useMemo(() => buildRouteLookup(data.navItems), [data.navItems]);

  const groupMap = useMemo(() => {
    const map = {};
    for (const item of data.navItems) {
      if (item.type === "group") {
        map[item.id] = {
          ...item,
          subPages: extractSubPages(data.sections[item.id], item.children)
        };
      }
    }
    return map;
  }, [data]);

  // Listen to browser Back / Forward & direct hash URL changes
  useEffect(() => {
    function handleHashChange() {
      setRoute(parseHashRoute(window.location.hash, data.navItems));
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [data.navItems]);

  // Lock body scroll when mobile drawer or lightbox modal is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen || lightboxItem ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen, lightboxItem]);

  const navigate = useCallback(
    (sectionOrId, explicitSub = undefined) => {
      let target;
      if (explicitSub !== undefined) {
        target = { section: sectionOrId, sub: explicitSub };
      } else if (routeLookup.has(sectionOrId)) {
        target = routeLookup.get(sectionOrId);
      } else {
        target = { section: "about", sub: null };
      }

      const nextHash = formatHashRoute(target.section, target.sub);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setRoute(target);
      setOpenDropdown(null);
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    [routeLookup]
  );

  function handleToggleGroup(groupKey) {
    setOpenGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }));
  }

  // Decide which SINGLE page to render
  let pageContent = null;

  if (route.section === "about") {
    pageContent = (
      <>
        <ProfileHero profile={data.profile} />
        <PortfolioSection
          id="about"
          html={data.sections.about || ""}
          onNavigate={navigate}
          onOpenLightbox={setLightboxItem}
        />
      </>
    );
  } else if (route.section === "contact") {
    pageContent = <ContactSection />;
  } else if (groupMap[route.section]) {
    const group = groupMap[route.section];
    if (route.sub && group.subPages[route.sub]) {
      const childMeta = findChildMeta(group.children, route.sub);
      pageContent = (
        <PortfolioSection
          id={route.sub}
          html={group.subPages[route.sub]}
          breadcrumb={{
            parentId: group.id,
            parentLabel: group.label,
            midId: childMeta?.parent?.id || null,
            midLabel: childMeta?.parent?.label || null,
            currentLabel: childMeta ? childMeta.label : route.sub
          }}
          onNavigate={navigate}
          onOpenLightbox={setLightboxItem}
        />
      );
    } else {
      pageContent = (
        <GroupIndexPage
          group={group}
          overviewHtml={group.subPages.__overview || ""}
          onNavigate={navigate}
        />
      );
    }
  } else {
    pageContent = (
      <PortfolioSection
        id={route.section}
        html={data.sections[route.section] || ""}
        onNavigate={navigate}
        onOpenLightbox={setLightboxItem}
      />
    );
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
        route={route}
        openGroups={openGroups}
        onToggleGroup={handleToggleGroup}
        onNavigate={navigate}
      />

      <TopNav
        profile={data.profile}
        navItems={data.navItems}
        route={route}
        openDropdown={openDropdown}
        setOpenDropdown={setOpenDropdown}
        onNavigate={navigate}
      />

      <div className="shell shell-top">
        <main className="main-content" id="main">
          <div className="content-container" key={`${route.section}/${route.sub || ""}`}>
            {pageContent}
          </div>
        </main>
      </div>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
