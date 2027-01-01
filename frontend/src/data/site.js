// Temporary photos already in the project. Replace with The Jewel by Ajay's own photos.
export const assets = {
  romance: "/necklace-hero-banner.png",
  romanceDetail: "/necklace-hero-banner.png",
  ring: "/ring-hero-banner.png",
  sardinia: "/jewelry-collection-banner.png",
  tahiti: "/blue-diamond.png",
  antarctica: "/bracelet-hero-banner.png",
  iceland: "/pink-diamond.png",
  salon: "/jewelry-collection-banner.png"
};

export const campaigns = [
  { slug: "art-of-giving", eyebrow: "The Jewel by Ajay", title: "The Joy of Giving", description: "Choose a diamond jewel to mark a day worth remembering.", image: assets.sardinia, action: "Discover", href: "/high-jewelry", position: "center" },
  { slug: "enduring-romance", eyebrow: "ENGAGEMENT AND BRIDAL", title: "A Promise in Diamonds", description: "Find a ring that tells your story.", image: assets.ring, action: "Discover", href: "/engagement-bridal", position: "right" },
  { slug: "season-to-celebrate", eyebrow: "FINE JEWELRY", title: "Made to Celebrate", description: "Diamond jewelry for every celebration, large or small.", image: assets.antarctica, action: "Discover", href: "/fine-jewelry", position: "center" },
  { slug: "rare-jewels", eyebrow: "COLORED DIAMONDS", title: "A World of Color", description: "Rare diamonds, chosen by The Jewel by Ajay.", image: assets.iceland, action: "Discover", href: "/high-jewelry", position: "center" }
];

export const collections = [
  { slug: "signature-diamonds", name: "Signature Diamonds", segment: "high-jewelry", caption: "Diamonds at the center", image: assets.tahiti, copy: "Designs that let a single remarkable diamond lead." },
  { slug: "diamond-cluster", name: "Diamond Cluster", segment: "fine-jewelry", caption: "Light from every side", image: assets.antarctica, copy: "Diamonds set close together for sparkle from every angle." },
  { slug: "with-love", name: "With Love", segment: "fine-jewelry", caption: "Made for gifting", image: assets.romance, copy: "Jewelry to give to the people you love." },
  { slug: "engagement-rings", name: "Engagement Rings", segment: "engagement-bridal", caption: "A promise in diamonds", image: assets.ring, copy: "Diamond rings for the moment you ask." },
  { slug: "accessories", name: "Accessories", segment: "accessories", caption: "The finishing touch", image: assets.sardinia, copy: "Accessories from The Jewel by Ajay." }
];

export const products = [
  { slug: "endless-love-necklace", name: "Endless Love Necklace", segment: "high-jewelry", collection: "Winston With Love", category: "Necklaces and Pendants", reference: "675487", image: assets.romance, secondaryImage: assets.romanceDetail, description: "Adapted from an archival Winston design, this diamond and ruby necklace has a signature twist motif, representing the intertwining of two souls.", details: "Set in platinum and 18K rose gold with 104 round rubies and 345 diamonds." },
  { slug: "majestic-escapes", name: "Majestic Escapes by Harry Winston", segment: "high-jewelry", collection: "Majestic Escapes", category: "High Jewelry", reference: "Collection", image: assets.sardinia, secondaryImage: assets.tahiti, description: "Inspired by the world's most captivating destinations, this collection transports you on a bejeweled journey.", details: "Discover suites inspired by coastlines, mountains and remarkable landscapes." },
  { slug: "winston-cluster", name: "Winston Cluster", segment: "fine-jewelry", collection: "Winston Cluster", category: "Fine Jewelry", reference: "Collection", image: assets.antarctica, secondaryImage: assets.iceland, description: "Iconic jewels that capture the light from every direction.", details: "Pear, marquise and round brilliant diamonds are set at varied angles to create sculptural dimension." },
  { slug: "enduring-romance", name: "Engagement and Bridal", segment: "engagement-bridal", collection: "Bridal", category: "Engagement and Bridal", reference: "Collection", image: assets.romanceDetail, secondaryImage: assets.romance, description: "Rare diamonds selected by the House for life's most meaningful moments.", details: "Explore engagement rings, wedding bands and wedding day jewels." },
  { slug: "wondrous-timepieces", name: "Wondrous Timepieces", segment: "timepieces", collection: "Timepieces", category: "Watches", reference: "Collection", image: assets.tahiti, secondaryImage: assets.sardinia, description: "Timepieces that bring together exceptional design and watchmaking savoir-faire.", details: "Discover the House's Avenue, Ocean, Emerald, Premier and Midnight collections." }
];

export const houseStory = {
  eyebrow: "The Jewel by Ajay",
  title: "Diamond jewelry for meaningful moments",
  description: "The Jewel by Ajay creates diamond jewelry for life's most meaningful moments.",
  image: assets.iceland
};
