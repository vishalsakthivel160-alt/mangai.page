export function decodeLabel(label) {
  return String(label || "")
    .replace(/&amp;/g, "&")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&rsquo;/g, "’");
}

// Build a lookup map of all routes (section + optional sub-page)
export function buildRouteLookup(navItems) {
  const map = new Map();
  for (const item of navItems) {
    map.set(item.id, { section: item.id, sub: null });
    if (item.type === "group") {
      for (const child of item.children) {
        map.set(child.id, { section: item.id, sub: child.id });
      }
    }
  }
  return map;
}

// Extract each sub-page's HTML cleanly from a parent section HTML string
export function extractSubPages(sectionHtml, children) {
  const pages = {};
  if (!sectionHtml || !children || !children.length) return pages;

  const positions = children.map((c) => {
    const re = new RegExp(`<h3[^>]*id="${c.id}"[^>]*>`);
    const match = sectionHtml.match(re);
    return { id: c.id, idx: match ? match.index : -1 };
  });

  for (let i = 0; i < positions.length; i++) {
    const { id, idx } = positions[i];
    if (idx === -1) continue;
    let end = sectionHtml.length;
    for (let j = i + 1; j < positions.length; j++) {
      if (positions[j].idx !== -1) {
        end = positions[j].idx;
        break;
      }
    }
    let chunk = sectionHtml.slice(idx, end).trim();
    // Remove trailing HTML comment meant for the next subsection
    chunk = chunk.replace(/\s*<!--[^>]*-->\s*$/, "").trim();
    // Remove leading inline margin-top override on standalone page title
    chunk = chunk.replace(/(<h3[^>]*id="[^"]+"[^>]*?)\s*style="margin-top:\s*8px;"/, "$1");
    pages[id] = chunk;
  }

  return pages;
}

// Parse URL hash like "#/education/edu-university" or "#edu-university"
export function parseHashRoute(hash, navItems) {
  const raw = String(hash || "").replace(/^#\/?/, "").trim();
  if (!raw || raw === "main") return { section: "about", sub: null };

  const lookup = buildRouteLookup(navItems);
  const parts = raw.split("/").filter(Boolean);

  if (parts.length >= 2 && lookup.has(parts[1])) {
    return lookup.get(parts[1]);
  }
  if (lookup.has(parts[0])) {
    return lookup.get(parts[0]);
  }
  return { section: "about", sub: null };
}

export function formatHashRoute(section, sub) {
  return sub ? `#/${section}/${sub}` : `#/${section}`;
}
