import express from "express";
import cors from "cors";
import helmet from "helmet";
import { campaigns, collections, navigation, products, salons } from "./data.js";
import { saveAppointment, subscribeEmail } from "./persistence.js";
import { getDatabase } from "./database.js";
import adminRoutes from "./admin-routes.js";

const app = express();
const port = Number(process.env.PORT || 4001);
app.set("trust proxy", 1);
const localOrigin = /^https?:\/\/(localhost|127\.0\.0\.1):\d+$/i;
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({
  origin(origin, callback) {
    if (!origin || localOrigin.test(origin) || process.env.FRONTEND_ORIGIN === origin) return callback(null, true);
    return callback(new Error("Origin is not allowed by the local demo API."));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json({ limit: "24kb" }));

const cleanText = (value, maxLength = 120) => String(value ?? "").trim().slice(0, maxLength);
const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const errorResponse = (res, status, message) => res.status(status).json({ error: message });

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "the-jewel-by-ajay-api" });
});

app.get("/api/banners", async (_req, res) => {
  const database = await getDatabase();
  const banners = await database.collection("banners").find({ active: true }).sort({ order: 1 }).toArray();
  res.json({ items: banners.map(({ _id, ...banner }) => ({ ...banner, id: _id.toString() })) });
});

app.get("/api/navigation", (_req, res) => {
  res.json({ items: navigation });
});

app.get("/api/campaigns", (_req, res) => {
  res.json({ items: campaigns });
});

app.get("/api/collections", (req, res) => {
  const segment = cleanText(req.query.segment, 40).toLowerCase();
  const items = !segment || segment === "all"
    ? collections
    : collections.filter((item) => item.segment === segment);
  res.json({ items, total: items.length });
});

app.get("/api/products", (req, res) => {
  const segment = cleanText(req.query.segment, 40).toLowerCase();
  const query = cleanText(req.query.q, 100).toLowerCase();
  const items = products.filter((product) => {
    const inSegment = !segment || segment === "all" || product.segment === segment;
    const matchesQuery = !query || [
      product.name, product.category, product.collection, product.reference, product.metal, product.description
    ].some((field) => String(field || "").toLowerCase().includes(query));
    return inSegment && matchesQuery;
  });
  res.json({ items, total: items.length });
});

app.get("/api/products/:slug", (req, res) => {
  const product = products.find((item) => item.slug === req.params.slug);
  if (!product) return errorResponse(res, 404, "Product not found.");
  return res.json({ item: product });
});

app.get("/api/salons", (req, res) => {
  const city = cleanText(req.query.city, 80).toLowerCase();
  const items = !city
    ? salons
    : salons.filter((salon) => salon.city.toLowerCase().includes(city) || salon.country.toLowerCase().includes(city));
  res.json({ items, total: items.length });
});

app.post("/api/appointments", async (req, res) => {
  const name = cleanText(req.body?.name, 80);
  const email = cleanText(req.body?.email, 180).toLowerCase();
  const city = cleanText(req.body?.city, 80);
  const requestType = cleanText(req.body?.requestType, 40).toLowerCase();
  const allowedTypes = new Set(["salon-appointment", "request-assistance"]);
  if (!name) return errorResponse(res, 400, "Please enter your name.");
  if (!validEmail(email)) return errorResponse(res, 400, "Please enter a valid email address.");
  if (!city) return errorResponse(res, 400, "Please select a city.");
  if (!allowedTypes.has(requestType)) return errorResponse(res, 400, "Please choose a valid request type.");

  await saveAppointment({
    product: cleanText(req.body?.product, 120),
    message: cleanText(req.body?.message, 500),
    name,
    email,
    city,
    requestType
  });
  return res.status(201).json({ message: "Thank you. Your request has been received." });
});

app.post("/api/newsletter", async (req, res) => {
  const email = cleanText(req.body?.email, 180).toLowerCase();
  if (!validEmail(email)) return errorResponse(res, 400, "Please enter a valid email address.");
  const duplicate = await subscribeEmail(email);
  return res.status(duplicate ? 200 : 201).json({
    message: duplicate ? "This address is already on the list." : "Thank you for your interest in The Jewel by Ajay."
  });
});

app.use("/api", adminRoutes);
app.use("/api", (_req, res) => errorResponse(res, 404, "API route not found."));
app.use((error, _req, res, _next) => {
  if (error?.message?.includes("Origin is not allowed")) return errorResponse(res, 403, error.message);
  if (error instanceof SyntaxError && "body" in error) return errorResponse(res, 400, "Invalid JSON body.");
  console.error(error);
  return errorResponse(res, 500, "An unexpected error occurred.");
});

app.listen(port, () => {
  console.log("The Jewel by Ajay API listening on http://localhost:" + port);
});
