export async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "The request could not be completed.");
  return result;
}

export async function uploadImage(file, folder) {
  if (!file.type.startsWith("image/")) throw new Error(`"${file.name}" is not an image.`);
  if (file.size > 10 * 1024 * 1024) throw new Error(`"${file.name}" is larger than 10 MB.`);
  const signed = await request("/api/admin/cloudinary-signature", { method: "POST", body: JSON.stringify({ folder }) });
  const data = new FormData();
  data.append("file", file);
  data.append("api_key", signed.apiKey);
  data.append("timestamp", String(signed.timestamp));
  data.append("folder", signed.folder);
  data.append("signature", signed.signature);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${signed.cloudName}/image/upload`, { method: "POST", body: data });
  const uploaded = await response.json();
  if (!response.ok) throw new Error(uploaded.error?.message || "Cloudinary could not upload this image.");
  return { url: uploaded.secure_url, publicId: uploaded.public_id };
}
