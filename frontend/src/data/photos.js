// Web-sized copies of the project photos. "cutout" photos have a transparent background,
// "small" ones are too low in resolution to fill a wide banner.
const copies = {
  "/necklace-hero-banner.png": { url: "/home/necklace.webp", kind: "cutout" },
  "/ring-hero-banner.png": { url: "/home/ring.jpg", kind: "full" },
  "/bracelet-hero-banner.png": { url: "/home/bracelet.jpg", kind: "full" },
  "/blue-necklace-banner.png": { url: "/home/statement.jpg", kind: "full" },
  "/jewelry-collection-banner.png": { url: "/home/collection.jpg", kind: "small" },
  "/blue-diamond.png": { url: "/home/gem-blue.webp", kind: "gem" },
  "/pink-diamond.png": { url: "/home/gem-pink.webp", kind: "gem" },
  "/yellow-diamond.png": { url: "/home/gem-yellow.webp", kind: "gem" },
  "/champagne-diamond.png": { url: "/home/gem-champagne.webp", kind: "gem" }
};

export function photo(src) {
  return copies[src] || { url: src, kind: "plain" };
}
