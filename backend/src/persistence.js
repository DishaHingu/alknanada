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

export async function getAdminSummary(productCount, collectionCount) {
  const database = await getDatabase();
  const [appointments, subscribers, recentAppointments] = await Promise.all([
    database.collection("appointments").countDocuments(),
    database.collection("newsletterSubscribers").countDocuments(),
    database.collection("appointments").find({}, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray()
  ]);
  return {
    products: productCount,
    collections: collectionCount,
    appointments,
    subscribers,
    recentAppointments
  };
}
