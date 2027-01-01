import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { findProduct, findProducts, normalizeInquiry, saveInquiry } from "./catalog.js";

// Public product and inquiry routes, shared by the local server and the Vercel function.
const router = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many inquiries. Please try again in a few minutes." }
});

router.get("/products", async (req, res) => {
  const { segment, category, collection, featured, q } = req.query;
  const items = await findProducts({ segment, category, collection, featured: featured === "1", query: q });
  res.json({ items, total: items.length });
});

router.get("/products/:slug", async (req, res) => {
  const item = await findProduct(req.params.slug);
  return item ? res.json({ item }) : res.status(404).json({ error: "Product not found." });
});

router.post("/inquiries", inquiryLimiter, async (req, res) => {
  const result = normalizeInquiry(req.body);
  if (result.error) return res.status(400).json({ error: result.error });
  const product = await findProduct(String(req.body?.product ?? ""));
  if (!product) return res.status(404).json({ error: "This product is no longer available." });
  await saveInquiry(result.value, product);
  return res.status(201).json({ message: "Thank you. We have received your inquiry and will be in touch soon." });
});

export default router;
