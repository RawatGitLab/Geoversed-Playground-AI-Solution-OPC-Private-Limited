import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MongoClient, type Collection } from "mongodb";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, "public", "assets", "data");
const DIST_DIR = path.resolve(__dirname, "dist");
const PUBLIC_DIR = path.resolve(__dirname, "public");

const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI?.trim() || "";
const MONGODB_DB = process.env.MONGODB_DB?.trim() || "Shapefile";
const MONGODB_COLLECTION = process.env.MONGODB_COLLECTION?.trim() || "Almora";

interface LayerConfig {
  names: string[];
  label: string;
  group: string;
  type: "poly" | "pt" | "ln";
  simplify?: number;
  searchLabel?: string;
}

const LAYER_CONFIG: Record<string, LayerConfig> = {
  district: { names: ["District-Boundary"], label: "District Boundary", group: "admin", type: "poly" },
  blocks: { names: ["Block-Boundary"], label: "Blocks", group: "admin", type: "poly", searchLabel: "Block" },
  tehsils: { names: ["Tehsil-Boundary"], label: "Tehsils", group: "admin", type: "poly", searchLabel: "Tehsil" },
  villages: { names: ["Villages"], label: "Villages (Pop. scaled)", group: "admin", type: "pt", searchLabel: "Village" },

  edu_primary: { names: ["Education-Primary-Schools"], label: "Primary Schools", group: "education", type: "pt", searchLabel: "Primary School" },
  edu_junior: { names: ["Education-Junior-High-Schools"], label: "Junior High Schools", group: "education", type: "pt", searchLabel: "Junior High School" },
  edu_high: { names: ["Education-Gov-High-Schools"], label: "High Schools", group: "education", type: "pt", searchLabel: "High School" },
  edu_girls_high: { names: ["Education-Gov-Girls-High-School"], label: "Girls High Schools", group: "education", type: "pt", searchLabel: "Girls High School" },
  edu_inter: { names: ["Education-Gov-Inter-Collages"], label: "Inter Colleges", group: "education", type: "pt", searchLabel: "Inter College" },
  edu_girls_inter: { names: ["Education-Gov-Girls-Inter-Collages"], label: "Girls Inter Colleges", group: "education", type: "pt", searchLabel: "Girls Inter College" },
  edu_higher: { names: ["Education-Higher-Education"], label: "Higher Education", group: "education", type: "pt", searchLabel: "Higher Education" },

  health_hospitals: {
    names: ["Health-District-Hospitals", "Health-Base-Hospitals", "Health-Civil-Hospitals", "Health-Women-Hospitals"],
    label: "Hospitals",
    group: "health",
    type: "pt",
    searchLabel: "Hospital",
  },
  health_chc: { names: ["Health-Community-Health-Centres"], label: "CHCs", group: "health", type: "pt", searchLabel: "CHC" },
  health_phc: { names: ["Health-Primary-Health-Centres"], label: "PHCs", group: "health", type: "pt", searchLabel: "PHC" },
  health_aphc: { names: ["Health-Additional-Primary-Health-Centres"], label: "APHCs", group: "health", type: "pt", searchLabel: "APHC" },
  health_anm: { names: ["Health-ANM-Centres"], label: "ANM Centres", group: "health", type: "pt", searchLabel: "ANM Centre" },
  health_allo: { names: ["Health-Allopathic-Centres"], label: "Allopathic", group: "health", type: "pt", searchLabel: "Allopathic Centre" },
  health_homeo: { names: ["Health-Homopathic-Centres"], label: "Homeopathic", group: "health", type: "pt", searchLabel: "Homeopathic Centre" },

  river_perennial: { names: ["River-Perennial(1965)"], label: "Perennial Streams", group: "rivers", type: "ln", simplify: 0.0008 },
  river_nonperennial: { names: ["River-Non-Perennial(1965)"], label: "Non-perennial Streams", group: "rivers", type: "ln", simplify: 0.0018 },

  roads: { names: ["Roads"], label: "Road Network", group: "roads", type: "ln", simplify: 0.0015 },
};

// Strict public-only attribute allowlist (excludes phone numbers, emails, caste, DOB, crime records, officer PII)
const SAFE_PROP_KEYS = new Set([
  "Name", "NAME", "name", "State", "District", "DIST_NAME", "Distt_Name", "Dist_Name",
  "Block", "BLOCK_NAME", "Block_Name", "BLK_NAME", "TEH_NAME", "Area", "Area_SQ",
  "Length", "Len_KM", "TOT_P", "TOT_M", "TOT_F", "No_HH", "LIT_RATE", "SEX_RATIO",
  "DENSITY", "TYPE", "CATEGORY", "Road_Name", "Road_Type", "VILL_NAME", "BULD_NAME",
]);

function roundCoord(n: number): number {
  return Math.round(n * 1e4) / 1e4;
}

function simplifyCoords(coords: unknown, tol = 0): unknown {
  if (!Array.isArray(coords) || coords.length === 0) return coords;
  if (typeof coords[0] === "number" && typeof coords[1] === "number") {
    return [roundCoord(coords[0]), roundCoord(coords[1])];
  }
  if (Array.isArray(coords[0]) && typeof coords[0][0] === "number") {
    const pts = coords as number[][];
    const first: number[] = [roundCoord(pts[0][0]), roundCoord(pts[0][1])];
    const out: number[][] = [first];
    let last = first;
    for (let i = 1; i < pts.length - 1; i++) {
      const p = [roundCoord(pts[i][0]), roundCoord(pts[i][1])];
      if (tol > 0) {
        const dx = p[0] - last[0];
        const dy = p[1] - last[1];
        if (dx * dx + dy * dy < tol * tol) continue;
      }
      out.push(p);
      last = p;
    }
    const lastPt = pts[pts.length - 1];
    const end = [roundCoord(lastPt[0]), roundCoord(lastPt[1])];
    if (out.length === 1 || end[0] !== last[0] || end[1] !== last[1]) {
      out.push(end);
    }
    return out;
  }
  return coords.map((sub) => simplifyCoords(sub, tol));
}

function sanitizeProps(props: unknown, extra: Record<string, string> = {}): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = { ...extra };
  if (!props || typeof props !== "object") return out;
  for (const [k, v] of Object.entries(props as Record<string, unknown>)) {
    if (!SAFE_PROP_KEYS.has(k)) continue;
    if (v === null || v === undefined || v === "") continue;
    if (typeof v === "string") out[k] = v.trim();
    else if (typeof v === "number" || typeof v === "boolean") out[k] = v;
  }
  return out;
}

let mongoClient: MongoClient | null = null;
let cachedCollection: Collection | null = null;
const cache = new Map<string, { expiresAt: number; payload: unknown }>();
const CACHE_TTL_MS = 10 * 60 * 1000;

async function getMongoCollection(): Promise<Collection | null> {
  if (!MONGODB_URI) return null;
  if (cachedCollection) return cachedCollection;
  try {
    mongoClient = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
    await mongoClient.connect();
    cachedCollection = mongoClient.db(MONGODB_DB).collection(MONGODB_COLLECTION);
    return cachedCollection;
  } catch {
    mongoClient = null;
    cachedCollection = null;
    return null;
  }
}

function readSnapshotFile(filename: string): unknown | null {
  const safeName = path.basename(filename);
  const resolved = path.resolve(DATA_DIR, safeName);
  if (!resolved.startsWith(DATA_DIR + path.sep)) return null;
  if (!fs.existsSync(resolved)) return null;
  try {
    return JSON.parse(fs.readFileSync(resolved, "utf8"));
  } catch {
    return null;
  }
}

async function fetchLayerGeoJSON(layerId: string): Promise<{ type: string; features: unknown[] } | null> {
  if (!Object.prototype.hasOwnProperty.call(LAYER_CONFIG, layerId)) return null;
  const cacheKey = `layer:${layerId}`;
  const hit = cache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.payload as { type: string; features: unknown[] };
  }

  const cfg = LAYER_CONFIG[layerId];
  const col = await getMongoCollection();
  if (col) {
    try {
      const docs = await col.find({ name: { $in: cfg.names } }).toArray();
      const features: unknown[] = [];
      for (const doc of docs) {
        const docName = typeof doc.name === "string" ? doc.name.replace(/-/g, " ") : "";
        const rawFeatures = Array.isArray(doc.features) ? doc.features : [];
        for (const f of rawFeatures) {
          if (!f || !f.geometry || !f.geometry.coordinates) continue;
          const isLine = f.geometry.type === "LineString" || f.geometry.type === "MultiLineString";
          const tol = isLine && cfg.simplify ? cfg.simplify : 0;
          features.push({
            type: "Feature",
            properties: sanitizeProps(
              f.properties,
              cfg.names.length > 1 && docName ? { Facility_Type: docName } : {}
            ),
            geometry: {
              type: f.geometry.type,
              coordinates: simplifyCoords(f.geometry.coordinates, tol),
            },
          });
        }
      }
      const payload = { type: "FeatureCollection", features };
      cache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, payload });
      return payload;
    } catch {
      // Fall back to sanitized local shapefile snapshot
    }
  }

  const snap = readSnapshotFile(`${layerId}.json`) as { type: string; features: unknown[] } | null;
  if (snap) {
    cache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, payload: snap });
    return snap;
  }
  return null;
}

interface SearchRecord {
  n: string;
  t: string;
  l: string;
  y: number;
  x: number;
  p?: number;
}

async function getSearchIndex(): Promise<SearchRecord[]> {
  const hit = cache.get("search_index");
  if (hit && hit.expiresAt > Date.now()) return hit.payload as SearchRecord[];

  const snap = readSnapshotFile("search.json") as SearchRecord[] | null;
  if (Array.isArray(snap) && snap.length > 0) {
    cache.set("search_index", { expiresAt: Date.now() + CACHE_TTL_MS, payload: snap });
    return snap;
  }

  const built: SearchRecord[] = [];
  const seen = new Set<string>();
  for (const [id, cfg] of Object.entries(LAYER_CONFIG)) {
    if (!cfg.searchLabel) continue;
    const fc = await fetchLayerGeoJSON(id);
    if (!fc) continue;
    for (const raw of fc.features as Array<{ properties?: Record<string, unknown>; geometry?: { type: string; coordinates: unknown } }>) {
      const p = raw.properties || {};
      const nm = String(p.Name || p.NAME || p.name || p.BOOTH_NAME || p.VILL_NAME || "").trim();
      if (nm.length < 2 || !raw.geometry) continue;
      let lat = 0;
      let lng = 0;
      let found = false;
      if (raw.geometry.type === "Point" && Array.isArray(raw.geometry.coordinates)) {
        lng = Number(raw.geometry.coordinates[0]);
        lat = Number(raw.geometry.coordinates[1]);
        found = Number.isFinite(lat) && Number.isFinite(lng);
      }
      if (!found) continue;
      const key = `${id}|${nm.toLowerCase()}|${roundCoord(lat)}|${roundCoord(lng)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const pop = Number(p.TOT_P || 0);
      const rec: SearchRecord = { n: nm, t: cfg.searchLabel, l: id, y: roundCoord(lat), x: roundCoord(lng) };
      if (pop > 0) rec.p = pop;
      built.push(rec);
    }
  }
  cache.set("search_index", { expiresAt: Date.now() + CACHE_TTL_MS, payload: built });
  return built;
}

async function startServer() {
  const app = express();
  app.disable("x-powered-by");

  app.get("/api/almora/summary", async (_req: Request, res: Response) => {
    try {
      const hit = cache.get("summary");
      if (hit && hit.expiresAt > Date.now()) {
        res.json(hit.payload);
        return;
      }

      const counts: Record<string, number> = {};
      const col = await getMongoCollection();
      let source = "snapshot";

      if (col) {
        try {
          const agg = await col
            .aggregate([
              { $project: { _id: 0, name: 1, count: { $size: { $ifNull: ["$features", []] } } } },
            ])
            .toArray();
          const byName = new Map<string, number>();
          for (const row of agg) {
            if (typeof row.name === "string") byName.set(row.name, Number(row.count) || 0);
          }
          for (const [id, cfg] of Object.entries(LAYER_CONFIG)) {
            counts[id] = cfg.names.reduce((sum, nm) => sum + (byName.get(nm) || 0), 0);
          }
          source = "mongodb";
        } catch {
          source = "snapshot";
        }
      }

      if (source === "snapshot") {
        const manifest = (readSnapshotFile("manifest.json") || {}) as Record<string, number>;
        for (const id of Object.keys(LAYER_CONFIG)) {
          counts[id] = Number(manifest[id] || 0);
        }
        counts.search = Number(manifest.search || 0);
      } else {
        const sIdx = await getSearchIndex();
        counts.search = sIdx.length;
      }

      const groups: Record<string, number> = {};
      for (const [id, cfg] of Object.entries(LAYER_CONFIG)) {
        groups[cfg.group] = (groups[cfg.group] || 0) + (counts[id] || 0);
      }

      const payload = { source, counts, groups };
      cache.set("summary", { expiresAt: Date.now() + CACHE_TTL_MS, payload });
      res.json(payload);
    } catch {
      res.status(500).json({ error: "Failed to load Almora layer summary" });
    }
  });

  app.get("/api/almora/layer/:layerId", async (req: Request, res: Response) => {
    const rawId = req.params.layerId;
    if (typeof rawId !== "string" || !/^[a-z0-9_]+$/.test(rawId) || !Object.prototype.hasOwnProperty.call(LAYER_CONFIG, rawId)) {
      res.status(400).json({ error: "Invalid layer identifier" });
      return;
    }
    try {
      const data = await fetchLayerGeoJSON(rawId);
      if (!data) {
        res.status(404).json({ error: "Layer not found" });
        return;
      }
      res.setHeader("Cache-Control", "public, max-age=300");
      res.json(data);
    } catch {
      res.status(500).json({ error: "Failed to load layer data" });
    }
  });

  app.get("/api/almora/search", async (req: Request, res: Response) => {
    const qRaw = req.query.q;
    const q = typeof qRaw === "string" ? qRaw.trim().toLowerCase().slice(0, 60) : "";
    if (q.length < 2) {
      res.json([]);
      return;
    }
    try {
      const idx = await getSearchIndex();
      const hits = idx
        .filter((item) => item.n.toLowerCase().includes(q))
        .sort((a, b) => {
          const pa = a.n.toLowerCase().startsWith(q) ? 0 : 1;
          const pb = b.n.toLowerCase().startsWith(q) ? 0 : 1;
          if (pa !== pb) return pa - pb;
          return (b.p || 0) - (a.p || 0);
        })
        .slice(0, 12);
      res.json(hits);
    } catch {
      res.status(500).json({ error: "Search unavailable" });
    }
  });

  if (process.env.NODE_ENV === "production") {
    app.use(express.static(DIST_DIR));
    app.use(express.static(PUBLIC_DIR));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(DIST_DIR, "index.html"));
    });
  } else {
    app.use(express.static(PUBLIC_DIR));
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT} (Almora data source: ${MONGODB_URI ? "MongoDB live" : "sanitized snapshot"})`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
