import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(__dirname, "data", "portfolio.json");
const INQUIRIES_PATH = path.join(__dirname, "data", "inquiries.json");
const DIST_DIR = path.join(ROOT, "dist");
const ASSETS_DIR = path.join(ROOT, "assets");
const PORT = Number(process.env.PORT) || 8080;

const app = express();
app.use(express.json({ limit: "256kb" }));

function loadPortfolio() {
  const raw = fs.readFileSync(DATA_PATH, "utf8");
  return JSON.parse(raw);
}

// Health check & summary counts
app.get("/api/health", (_req, res) => {
  const data = loadPortfolio();
  const pubs = data.structured?.publications || {};
  res.json({
    ok: true,
    name: data.profile?.name,
    counts: {
      universities: (data.structured?.universities || []).length,
      thesisPdfs: (data.structured?.thesisPdfs || []).length,
      books: (data.structured?.books || []).length,
      oum: (pubs.oum || []).length,
      nzi: (pubs.nzi || []).length,
      policyMonographs: (pubs.policyMonographs || []).length,
      issueAnalyses: (pubs.issueAnalyses || []).length,
      occasionalPapers: (pubs.occasionalPapers || []).length,
      foreignPolicyAnalyses: (pubs.foreignPolicyAnalyses || []).length
    }
  });
});

// Full portfolio payload
app.get("/api/portfolio", (_req, res) => {
  try {
    res.json(loadPortfolio());
  } catch (err) {
    console.error("Failed to load portfolio data:", err);
    res.status(500).json({ error: "Unable to load portfolio data." });
  }
});

// Contact form endpoint (validates & persists inquiries locally)
app.post("/api/contact", (req, res) => {
  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim();
  const message = String(req.body?.message || "").trim();

  if (!name || !email || !message || !email.includes("@")) {
    return res.status(400).json({
      error: "Please complete your name, a valid email address, and your message."
    });
  }

  let inquiries = [];
  if (fs.existsSync(INQUIRIES_PATH)) {
    try {
      inquiries = JSON.parse(fs.readFileSync(INQUIRIES_PATH, "utf8"));
      if (!Array.isArray(inquiries)) inquiries = [];
    } catch {
      inquiries = [];
    }
  }

  const entry = {
    id: Date.now(),
    name,
    email,
    message,
    submittedAt: new Date().toISOString()
  };
  inquiries.push(entry);
  fs.writeFileSync(INQUIRIES_PATH, JSON.stringify(inquiries, null, 2), "utf8");

  return res.status(201).json({
    ok: true,
    message: `Thanks, ${name}! Your inquiry has been saved by the Node.js server.`
  });
});

// Serve static assets (CV PDF, thesis PDFs, education logos, book covers)
app.use("/assets", express.static(ASSETS_DIR));

// Serve built React app from dist/
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get("*", (req, res) => {
    if (req.path.startsWith("/api/")) {
      return res.status(404).json({ error: "API route not found" });
    }
    return res.sendFile(path.join(DIST_DIR, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.send("React build not found. Run 'npm run build' first, then 'npm start'.");
  });
}

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Portfolio server (Node.js + Express + React) running at http://localhost:${PORT}/`);
});
