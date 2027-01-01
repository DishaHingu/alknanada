import crypto from "node:crypto";
import { products as sampleProducts } from "./data.js";
import { getDatabase } from "./database.js";

export const segments = ["high-jewelry", "fine-jewelry", "engagement-bridal", "accessories"];
export const categories = [
  "Necklaces and Pendants", "Rings", "Earrings", "Bracelets", "Charms",
  "Engagement Rings", "Wedding Bands", "Wedding Day Jewels", "Accessories"
];
export const inquiryStatuses = ["new", "contacted", "closed"];

const text = (value, maxLength) => String(value ?? "").trim().slice(0, maxLength);
const slugify = (value) => value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

// "necklaces" in a page address matches "Necklaces and Pendants".
const inCategory = (category, wanted) => {
  const slug = slugify(category || "");
  return slug === wanted || slug.startsWith(wanted + "-");
};

export function toProduct(document) {
  const { _id, images = [], ...product } = document;
  return { ...product, id: _id.toString(), images, image: images[0]?.url || "", gallery: images.map((item) => item.url) };
}

function toPublicProduct(document) {
  const { images, active, createdAt, updatedAt, ...product } = toProduct(document);
  return product;
}

// The sample products stand in until the first product is added in the admin page.
async function publicProducts() {
  const collection = (await getDatabase()).collection("products");
  const documents = await collection.find({ active: true }).sort({ createdAt: -1 }).toArray();
  if (documents.length) return documents.map(toPublicProduct);
  return await collection.findOne({}) ? [] : sampleProducts;
}

export async function findProducts({ segment, category, collection, featured, query }) {
  const wanted = text(query, 100).toLowerCase();
  const segmentSlug = text(segment, 40).toLowerCase();
  const categorySlug = slugify(text(category, 80));
  const collectionSlug = slugify(text(collection, 80));
  return (await publicProducts()).filter((product) =>
    (!segmentSlug || segmentSlug === "all" || product.segment === segmentSlug)
    && (!categorySlug || inCategory(product.category, categorySlug))
    && (!collectionSlug || slugify(product.collection || "") === collectionSlug)
    && (!featured || product.featured === true)
    && (!wanted || [product.name, product.category, product.collection, product.reference, product.metal, product.description]
      .some((field) => String(field || "").toLowerCase().includes(wanted))));
}

export async function findProduct(slug) {
  return (await publicProducts()).find((product) => product.slug === slug);
}

export function normalizeProduct(body) {
  const images = (Array.isArray(body?.images) ? body.images : []).slice(0, 8)
    .map((item) => ({ url: text(item?.url, 1000), publicId: text(item?.publicId, 200) }));
  const value = {
    name: text(body?.name, 120),
    segment: text(body?.segment, 40),
    category: text(body?.category, 80),
    collection: text(body?.collection, 80),
    reference: text(body?.reference, 60),
    priceLabel: text(body?.priceLabel, 60) || "Price upon request",
    metal: text(body?.metal, 160),
    description: text(body?.description, 2000),
    details: text(body?.details, 2000),
    images,
    featured: body?.featured === true,
    active: body?.active === true
  };
  if (!slugify(value.name)) return { error: "Enter a product name using English letters or numbers." };
  if (!segments.includes(value.segment)) return { error: "Choose where the product appears." };
  if (!categories.includes(value.category)) return { error: "Choose a category." };
  if (!value.description) return { error: "Enter a description." };
  if (!images.length) return { error: "Upload at least one photo." };
  if (images.some((item) => !item.url.startsWith("https://") || !item.publicId)) return { error: "Upload the photos again before saving." };
  return { value };
}

export async function createProduct(value) {
  const collection = (await getDatabase()).collection("products");
  const now = new Date().toISOString();
  const base = slugify(value.name);
  // Two products may share a name, so a taken address gets a short suffix.
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const slug = attempt ? `${base}-${crypto.randomBytes(3).toString("hex")}` : base;
    try {
      const document = { ...value, slug, createdAt: now, updatedAt: now };
      const { insertedId } = await collection.insertOne(document);
      return toProduct({ ...document, _id: insertedId });
    } catch (error) {
      if (error?.code !== 11000) throw error;
    }
  }
  throw new Error("Could not create a unique address for this product.");
}

export function normalizeInquiry(body) {
  const value = {
    name: text(body?.name, 80),
    email: text(body?.email, 180).toLowerCase(),
    phone: text(body?.phone, 30),
    message: text(body?.message, 1000)
  };
  if (!value.name) return { error: "Please enter your name." };
  if (!/^\+?[\d\s()-]{7,}$/.test(value.phone) || value.phone.replace(/\D/g, "").length < 7) return { error: "Please enter a valid phone number." };
  if (value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) return { error: "Please enter a valid email address." };
  return { value };
}

export async function saveInquiry(value, product) {
  const inquiry = {
    ...value,
    product: { slug: product.slug, name: product.name, reference: product.reference || "", image: product.image || "" },
    status: "new",
    createdAt: new Date().toISOString()
  };
  await (await getDatabase()).collection("inquiries").insertOne(inquiry);
}
