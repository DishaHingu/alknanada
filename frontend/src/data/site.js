const root = "https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int";

export const assets = {
  romance: root + "/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_a.png?rev=1be9cb971f5f4285b567834a21baeef1",
  romanceDetail: root + "/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_b.png?rev=c5df54eafe6b497fa6c1a3a83bf94c98",
  sardinia: root + "/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_sardinia_1d.jpg?rev=65448f77f5c9413194e6cf98ae829ca1",
  tahiti: root + "/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_tahiti_1d.jpg?rev=924e57b532964c80848e7b12d1c67783",
  antarctica: root + "/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_antartica_1d.jpg?rev=56e4eb249b544f0ea6315fb7efb08377",
  iceland: root + "/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_iceland_1d.jpg?rev=0e674187f7b240ffbb0add7dc5f1c151",
  salon: root + "/locations/generic/sbs_salon_general.jpg?rev=f449513b2c5b48c1b34bbbfcd7de0815"
};

export const campaigns = [
  { slug: "art-of-giving", eyebrow: "A HOUSE OF EXCEPTIONAL JEWELS", title: "The Art of Giving", description: "Celebrate those closest to you with exceptional jewels and timepieces they can treasure for a lifetime.", image: assets.sardinia, action: "Discover", href: "/high-jewelry", position: "center" },
  { slug: "enduring-romance", eyebrow: "A SEASON TO CELEBRATE", title: "An Enduring Romance", description: "Find exceptional jewels to celebrate the season of romance.", image: assets.romance, action: "Discover", href: "/engagement-bridal", position: "right" },
  { slug: "wondrous-timepieces", eyebrow: "HARRY WINSTON TIMEPIECES", title: "Wondrous Timepieces", description: "Give the gift of timeless elegance.", image: assets.tahiti, action: "Discover", href: "/timepieces", position: "center" },
  { slug: "season-to-celebrate", eyebrow: "A HOUSE ICON", title: "A Season to Celebrate", description: "The iconic Cluster Collection, inspired by nature's own brilliance.", image: assets.antarctica, action: "Discover", href: "/fine-jewelry", position: "center" },
  { slug: "rare-jewels", eyebrow: "RARE JEWELS OF THE WORLD", title: "Exceptional by nature", description: "Discover Harry Winston Rare Jewels of the World.", image: assets.iceland, action: "Discover", href: "/high-jewelry", position: "center" }
];

export const collections = [
  { slug: "majestic-escapes", name: "Majestic Escapes", segment: "high-jewelry", caption: "A journey in rare gems", image: assets.sardinia, copy: "Celebrate the beauty of the world's most extraordinary destinations." },
  { slug: "winston-icons", name: "Winston Icons", segment: "high-jewelry", caption: "Magnificent diamonds", image: assets.tahiti, copy: "Magnificent diamonds take center stage in the House's most iconic design motifs." },
  { slug: "winston-cluster", name: "Winston Cluster", segment: "fine-jewelry", caption: "A House signature", image: assets.antarctica, copy: "Varying diamond cuts are paired in three-dimensional jewels full of brilliance." },
  { slug: "lily-cluster", name: "Lily Cluster", segment: "fine-jewelry", caption: "Inspired by nature", image: assets.iceland, copy: "Sculptured designs reimagine the elegant fluidity of lilies." },
  { slug: "engagement-rings", name: "Engagement Rings", segment: "engagement-bridal", caption: "A promise in diamonds", image: assets.romance, copy: "Rare diamonds selected for color, clarity and exceptional brilliance." },
  { slug: "timepieces", name: "Wondrous Timepieces", segment: "timepieces", caption: "The art of time", image: assets.tahiti, copy: "A collection of exceptional timepieces, designed with precision and imagination." },
  { slug: "winston-with-love", name: "Winston With Love", segment: "fine-jewelry", caption: "The many expressions of love", image: assets.romance, copy: "A modern expression of the House aesthetic, told in exquisite gemstones." },
  { slug: "accessories", name: "Accessories", segment: "accessories", caption: "The finishing touch", image: assets.sardinia, copy: "A considered selection of accessories from the House of Harry Winston." }
];

export const products = [
  { slug: "endless-love-necklace", name: "Endless Love Necklace", segment: "high-jewelry", collection: "Winston With Love", category: "Necklaces and Pendants", reference: "675487", image: assets.romance, secondaryImage: assets.romanceDetail, description: "Adapted from an archival Winston design, this diamond and ruby necklace has a signature twist motif, representing the intertwining of two souls.", details: "Set in platinum and 18K rose gold with 104 round rubies and 345 diamonds." },
  { slug: "majestic-escapes", name: "Majestic Escapes by Harry Winston", segment: "high-jewelry", collection: "Majestic Escapes", category: "High Jewelry", reference: "Collection", image: assets.sardinia, secondaryImage: assets.tahiti, description: "Inspired by the world's most captivating destinations, this collection transports you on a bejeweled journey.", details: "Discover suites inspired by coastlines, mountains and remarkable landscapes." },
  { slug: "winston-cluster", name: "Winston Cluster", segment: "fine-jewelry", collection: "Winston Cluster", category: "Fine Jewelry", reference: "Collection", image: assets.antarctica, secondaryImage: assets.iceland, description: "Iconic jewels that capture the light from every direction.", details: "Pear, marquise and round brilliant diamonds are set at varied angles to create sculptural dimension." },
  { slug: "enduring-romance", name: "Engagement and Bridal", segment: "engagement-bridal", collection: "Bridal", category: "Engagement and Bridal", reference: "Collection", image: assets.romanceDetail, secondaryImage: assets.romance, description: "Rare diamonds selected by the House for life's most meaningful moments.", details: "Explore engagement rings, wedding bands and wedding day jewels." },
  { slug: "wondrous-timepieces", name: "Wondrous Timepieces", segment: "timepieces", collection: "Timepieces", category: "Watches", reference: "Collection", image: assets.tahiti, secondaryImage: assets.sardinia, description: "Timepieces that bring together exceptional design and watchmaking savoir-faire.", details: "Discover the House's Avenue, Ocean, Emerald, Premier and Midnight collections." }
];

export const houseStory = {
  eyebrow: "THE HOUSE OF HARRY WINSTON",
  title: "A legacy written in diamonds",
  description: "Since 1932, the House of Harry Winston has been recognized for the extraordinary beauty of its diamonds, its expert craftsmanship and its singular approach to design.",
  image: assets.iceland
};
