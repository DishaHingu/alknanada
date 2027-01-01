import crypto from "node:crypto";
import { Router } from "express";
import { ObjectId } from "mongodb";
import { v2 as cloudinary } from "cloudinary";
import { rateLimit } from "express-rate-limit";
import { getDatabase } from "./database.js";
import { collections } from "./data.js";
import { createProduct, inquiryStatuses, normalizeProduct, toProduct } from "./catalog.js";
import { getAdminSummary } from "./persistence.js";

const router = Router();
const cookieName = "jewel_admin_session";
const sessionDuration = 8 * 60 * 60 * 1000;
const uploadFolders = ["homepage-banners", "products"];

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false
});

router.use("/admin", (_req, res, next) => {
  res.set("Cache-Control", "no-store");
  return next();
});

function sessionSignature(expiresAt, password) {
  return crypto.createHmac("sha256", password).update(expiresAt).digest("base64url");
}

function hasAdminSession(req) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 16) return false;
  const cookie = (req.headers.cookie || "").split(";").map((part) => part.trim())
    .find((part) => part.startsWith(cookieName + "="));
  if (!cookie) return false;

  const [expiresAt, signature] = cookie.slice(cookieName.length + 1).split(".");
  if (!expiresAt || !signature || Number(expiresAt) <= Date.now()) return false;
  const expected = sessionSignature(expiresAt, password);
  const actualBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  return actualBytes.length === expectedBytes.length && crypto.timingSafeEqual(actualBytes, expectedBytes);
}

function requireAdmin(req, res, next) {
  if (!hasAdminSession(req)) return res.status(401).json({ error: "Please sign in again." });
  return next();
}

function text(value, maxLength) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function normalizeBanner(body) {
  const title = text(body?.title, 100);
  const description = text(body?.description, 300);
  const eyebrow = text(body?.eyebrow, 80);
  const cta = text(body?.cta, 40);
  const href = text(body?.href, 200);
  const image = text(body?.image, 1000);
  const imagePublicId = text(body?.imagePublicId, 200);
  const imagePosition = text(body?.imagePosition, 40) || "center center";
  const order = Number(body?.order);

  if (!title || !eyebrow || !description || !cta) return { error: "Complete the banner title, eyebrow, description, and button label." };
  if (!href.startsWith("/") || href.startsWith("//") || href.includes("\\") || /[\u0000-\u001f]/.test(href)) {
    return { error: "Banner links must be a path on this website." };
  }
  if (!image.startsWith("https://") || !imagePublicId) return { error: "Upload a banner image to Cloudinary before saving." };
  if (!/^(center|left|right|\d{1,3}%)\s+(center|top|bottom|\d{1,3}%)$/.test(imagePosition)) {
    return { error: "Choose a valid image position, such as 'center center' or 'right center'." };
  }
  if (!Number.isInteger(order) || order < 1 || order > 99) return { error: "Order must be a number from 1 to 99." };

  return {
    value: {
      title,
      eyebrow,
      description,
      cta,
      href,
      image,
      imagePublicId,
      imagePosition,
      order,
      active: body?.active === true
    }
  };
}

function toBanner(document) {
  const { _id, ...banner } = document;
  return { ...banner, id: _id.toString() };
}

router.post("/admin/login", loginLimiter, (req, res) => {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword || configuredPassword.length < 16) {
    return res.status(503).json({ error: "Admin login is not configured. Set ADMIN_PASSWORD to at least 16 characters." });
  }

  const submittedPassword = typeof req.body?.password === "string" ? req.body.password : "";
  const submitted = Buffer.from(submittedPassword);
  const expected = Buffer.from(configuredPassword);
  const valid = submitted.length === expected.length && crypto.timingSafeEqual(submitted, expected);
  if (!valid) return res.status(401).json({ error: "Incorrect admin password." });

  const expiresAt = String(Date.now() + sessionDuration);
  const value = expiresAt + "." + sessionSignature(expiresAt, configuredPassword);
  res.cookie(cookieName, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/admin",
    maxAge: sessionDuration
  });
  return res.json({ authenticated: true });
});

router.get("/admin/session", (req, res) => {
  if (!hasAdminSession(req)) return res.status(401).json({ authenticated: false });
  return res.json({ authenticated: true });
});

router.get("/admin/summary", requireAdmin, async (_req, res) => {
  res.json(await getAdminSummary(collections.length));
});

router.post("/admin/logout", (_req, res) => {
  res.clearCookie(cookieName, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/admin"
  });
  return res.json({ authenticated: false });
});

router.use("/admin", requireAdmin);

router.get("/admin/banners", async (_req, res) => {
  const database = await getDatabase();
  const banners = await database.collection("banners").find({}).sort({ order: 1 }).toArray();
  return res.json({ items: banners.map(toBanner) });
});

router.post("/admin/banners", async (req, res) => {
  const result = normalizeBanner(req.body);
  if (result.error) return res.status(400).json({ error: result.error });

  const database = await getDatabase();
  const banner = { ...result.value, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  const inserted = await database.collection("banners").insertOne(banner);
  return res.status(201).json({ item: { ...banner, id: inserted.insertedId.toString() } });
});

router.put("/admin/banners/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: "Invalid banner ID." });
  const result = normalizeBanner(req.body);
  if (result.error) return res.status(400).json({ error: result.error });

  const database = await getDatabase();
  const collection = database.collection("banners");
  const update = await collection.updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { ...result.value, updatedAt: new Date().toISOString() } }
  );
  if (!update.matchedCount) return res.status(404).json({ error: "Banner not found." });
  const updatedBanner = await collection.findOne({ _id: new ObjectId(req.params.id) });
  return res.json({ item: toBanner(updatedBanner) });
});

router.delete("/admin/banners/:id", async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: "Invalid banner ID." });
  const database = await getDatabase();
  const result = await database.collection("banners").deleteOne({ _id: new ObjectId(req.params.id) });
  if (!result.deletedCount) return res.status(404).json({ error: "Banner not found." });
  return res.json({ deleted: true });
});

router.param("id", (_req, res, next, id) => ObjectId.isValid(id) ? next() : res.status(400).json({ error: "Invalid ID." }));

router.get("/admin/products", async (_req, res) => {
  const products = await (await getDatabase()).collection("products").find({}).sort({ createdAt: -1 }).toArray();
  return res.json({ items: products.map(toProduct) });
});

router.post("/admin/products", async (req, res) => {
  const result = normalizeProduct(req.body);
  if (result.error) return res.status(400).json({ error: result.error });
  return res.status(201).json({ item: await createProduct(result.value) });
});

router.put("/admin/products/:id", async (req, res) => {
  const result = normalizeProduct(req.body);
  if (result.error) return res.status(400).json({ error: result.error });
  // The address (slug) stays the same so links that were already shared keep working.
  const updated = await (await getDatabase()).collection("products").findOneAndUpdate(
    { _id: new ObjectId(req.params.id) },
    { $set: { ...result.value, updatedAt: new Date().toISOString() } },
    { returnDocument: "after" }
  );
  return updated ? res.json({ item: toProduct(updated) }) : res.status(404).json({ error: "Product not found." });
});

router.patch("/admin/inquiries/:id", async (req, res) => {
  const status = req.body?.status;
  if (!inquiryStatuses.includes(status)) return res.status(400).json({ error: "Choose a valid status." });
  const result = await (await getDatabase()).collection("inquiries").updateOne({ _id: new ObjectId(req.params.id) }, { $set: { status } });
  return result.matchedCount ? res.json({ status }) : res.status(404).json({ error: "Inquiry not found." });
});

for (const [path, name] of [["inquiries", "inquiries"], ["appointments", "appointments"], ["subscribers", "newsletterSubscribers"]]) {
  router.get("/admin/" + path, async (_req, res) => {
    const items = await (await getDatabase()).collection(name).find({}).sort({ createdAt: -1 }).limit(500).toArray();
    return res.json({ items: items.map(({ _id, ...item }) => ({ ...item, id: _id.toString() })) });
  });
}

for (const name of ["products", "inquiries"]) {
  router.delete("/admin/" + name + "/:id", async (req, res) => {
    const result = await (await getDatabase()).collection(name).deleteOne({ _id: new ObjectId(req.params.id) });
    return result.deletedCount ? res.json({ deleted: true }) : res.status(404).json({ error: "This item no longer exists." });
  });
}

router.post("/admin/cloudinary-signature", (req, res) => {
  const { cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret } = cloudinary.config();
  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(503).json({ error: "Cloudinary is not configured. Set CLOUDINARY_URL in Vercel." });
  }

  const folder = req.body?.folder ?? uploadFolders[0];
  if (!uploadFolders.includes(folder)) return res.status(400).json({ error: "Invalid upload folder." });
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder, timestamp };
  return res.json({
    cloudName,
    apiKey,
    timestamp,
    folder,
    signature: cloudinary.utils.api_sign_request(params, apiSecret)
  });
});

export default router;
