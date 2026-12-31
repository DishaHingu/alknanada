import crypto from "node:crypto";
import { Router } from "express";
import { ObjectId } from "mongodb";
import { v2 as cloudinary } from "cloudinary";
import { rateLimit } from "express-rate-limit";
import { getDatabase } from "./database.js";
import { collections, products } from "./data.js";
import { getAdminSummary } from "./persistence.js";

const router = Router();
const cookieName = "jewel_admin_session";
const sessionDuration = 8 * 60 * 60 * 1000;
const uploadFolder = "homepage-banners";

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
  if (!hasAdminSession(req)) return res.status(401).json({ error: "Please sign in to manage banners." });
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
  res.json(await getAdminSummary(products.length, collections.length));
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

router.post("/admin/cloudinary-signature", (req, res) => {
  const { cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret } = cloudinary.config();
  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(503).json({ error: "Cloudinary is not configured. Set CLOUDINARY_URL in Vercel." });
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder: uploadFolder, timestamp };
  return res.json({
    cloudName,
    apiKey,
    timestamp,
    folder: uploadFolder,
    signature: cloudinary.utils.api_sign_request(params, apiSecret)
  });
});

export default router;
