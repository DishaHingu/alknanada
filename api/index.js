import express from "express";
import cors from "cors";
import helmet from "helmet";
import { campaigns, collections, navigation, products, salons } from "../backend/src/data.js";
import { getDatabase } from "../backend/src/database.js";
import { saveAppointment, subscribeEmail } from "../backend/src/persistence.js";
import adminRoutes from "../backend/src/admin-routes.js";

const app = express();
app.set("trust proxy", 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors());
app.use(express.json({ limit: "24kb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "the-jewel-by-ajay-api" }));
app.get("/api/banners", async (_req, res) => {
  const database = await getDatabase();
  const items = await database.collection("banners").find({ active: true }).sort({ order: 1 }).toArray();
  res.json({ items: items.map(({ _id, ...banner }) => ({ ...banner, id: _id.toString() })) });
});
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
app.post("/api/appointments", async (req, res) => {
  const name = String(req.body?.name ?? "").trim().slice(0, 80);
  const email = String(req.body?.email ?? "").trim().slice(0, 180).toLowerCase();
  const city = String(req.body?.city ?? "").trim().slice(0, 80);
  const requestType = String(req.body?.requestType ?? "").trim().toLowerCase();
  if (!name) return res.status(400).json({ error: "Please enter your name." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  if (!city) return res.status(400).json({ error: "Please select a city." });
  if (!["salon-appointment", "request-assistance"].includes(requestType)) return res.status(400).json({ error: "Please choose a valid request type." });

  await saveAppointment({
    name,
    email,
    city,
    requestType,
    product: String(req.body?.product ?? "").trim().slice(0, 120),
    message: String(req.body?.message ?? "").trim().slice(0, 500)
  });
  return res.status(201).json({ message: "Thank you. Your request has been received." });
});
app.post("/api/newsletter", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().slice(0, 180).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Please enter a valid email address." });
  const duplicate = await subscribeEmail(email);
  return res.status(duplicate ? 200 : 201).json({
    message: duplicate ? "This address is already on the list." : "Thank you for your interest in The Jewel by Ajay."
  });
});

app.use("/api", adminRoutes);
app.use((error, _req, res, _next) => {
  console.error(error);
  return res.status(500).json({ error: "An unexpected error occurred." });
});

export default app;
