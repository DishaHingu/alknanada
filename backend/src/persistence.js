import crypto from "node:crypto";
import { getDatabase } from "./database.js";

export async function saveAppointment(appointment) {
  const savedAppointment = {
    ...appointment,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString()
  };
  const database = await getDatabase();
  await database.collection("appointments").insertOne(savedAppointment);
  return savedAppointment;
}

export async function subscribeEmail(email) {
  const database = await getDatabase();
  const result = await database.collection("newsletterSubscribers").updateOne(
    { email },
    { $setOnInsert: { email, createdAt: new Date().toISOString() } },
    { upsert: true }
  );
  return result.upsertedCount === 0;
}

export async function getAdminSummary(collectionCount) {
  const database = await getDatabase();
  const recent = (name) => database.collection(name).find({}).sort({ createdAt: -1 }).limit(5).toArray();
  const [products, inquiries, newInquiries, appointments, subscribers, recentInquiries, recentAppointments] = await Promise.all([
    database.collection("products").countDocuments(),
    database.collection("inquiries").countDocuments(),
    database.collection("inquiries").countDocuments({ status: "new" }),
    database.collection("appointments").countDocuments(),
    database.collection("newsletterSubscribers").countDocuments(),
    recent("inquiries"),
    recent("appointments")
  ]);
  const withId = ({ _id, ...item }) => ({ ...item, id: _id.toString() });
  return {
    products,
    collections: collectionCount,
    inquiries,
    newInquiries,
    appointments,
    subscribers,
    recentInquiries: recentInquiries.map(withId),
    recentAppointments: recentAppointments.map(withId)
  };
}
