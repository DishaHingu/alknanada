export function formatProductLabel(value) {
  return String(value || "").replaceAll("-", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}
