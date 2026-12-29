import express from "express";
import cors from "cors";
import helmet from "helmet";
import { campaigns, collections, navigation, products, salons } from "../backend/src/data.js";

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors());
app.use(express.json({ limit: "24kb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "harry-winston-demo-api" }));
app.get("/api/navigation", (_req, res) => res.json({ items: navigation }));
app.get("/api/campaigns", (_req, res) => res.json({ items: campaigns }));
app.get("/api/collections", (req, res) => {
  const segment = String(req.query.segment || "").toLowerCase();
  const items = !segment || segment === "all" ? collections : collections.filter((item) => item.segment === segment);
  res.json({ items, total: items.length });
});
app.get("/api/products", (req, res) => {
  const query = String(req.query.q || "").toLowerCase();
  const items = products.filter((product) => !query || [product.name, product.category, product.collection, product.reference].some((field) => String(field || "").toLowerCase().includes(query)));
  res.json({ items, total: items.length });
});
app.get("/api/products/:slug", (req, res) => {
  const item = products.find((product) => product.slug === req.params.slug);
  return item ? res.json({ item }) : res.status(404).json({ error: "Product not found." });
});
app.get("/api/salons", (_req, res) => res.json({ items: salons, total: salons.length }));
app.get("/api/admin/summary", (_req, res) => res.json({ products: products.length, collections: collections.length, appointments: 0, subscribers: 0, recentAppointments: [] }));

export default app;
