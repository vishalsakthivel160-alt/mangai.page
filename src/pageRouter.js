export function decodeLabel(label) {
  return String(label || "")
    .replace(/&amp;/g, "&")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&rsquo;/g, "’");
}

// Flatten nested group children while keeping optional parent metadata
export function flattenChildren(children, parent = null) {
  const flat = [];
  if (!children || !children.length) return flat;
  for (const child of children) {
    flat.push({ ...child, parent });
    if (child.children && child.children.length) {
      flat.push(...flattenChildren(child.children, { id: child.id, label: child.label }));
    }
  }
  return flat;
}

export function findChildMeta(children, id) {
  return flattenChildren(children).find((c) => c.id === id) || null;
}

// Build a lookup map of all routes (section + optional sub-page)
export function buildRouteLookup(navItems) {
  const map = new Map();
  for (const item of navItems) {
    map.set(item.id, { section: item.id, sub: null });
    if (item.type === "group") {
      for (const child of flattenChildren(item.children)) {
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

  const flat = flattenChildren(children);
  const positions = flat
    .map((c) => {
      const re = new RegExp(`<h3[^>]*id="${c.id}"[^>]*>`);
      const match = sectionHtml.match(re);
      return { id: c.id, idx: match ? match.index : -1 };
    })
    .filter((p) => p.idx !== -1)
    .sort((a, b) => a.idx - b.idx);

  // Also grab an optional overview block (e.g., #exp-overview, #design-overview) if present before the first child
  const overviewMatch = sectionHtml.match(/<h3[^>]*id="[a-z]+-overview"[^>]*>/);
  const firstChildIdx = positions.length ? positions[0].idx : sectionHtml.length;
  if (overviewMatch && overviewMatch.index < firstChildIdx) {
    let ov = sectionHtml.slice(overviewMatch.index, firstChildIdx).trim();
    ov = ov.replace(/\s*<!--[^>]*-->\s*$/, "").trim();
    ov = ov.replace(/(<h3[^>]*id="[^"]+"[^>]*?)\s*style="margin-top:\s*8px;"/, "$1");
    pages["__overview"] = ov;
  }

  for (let i = 0; i < positions.length; i++) {
    const { id, idx } = positions[i];
    const end = i + 1 < positions.length ? positions[i + 1].idx : sectionHtml.length;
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
