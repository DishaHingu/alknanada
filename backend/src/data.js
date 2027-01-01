// Used only by the sample products below; remove together with them.
const mediaRoot = "https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int";

const image = (path) => mediaRoot + "/" + path;

export const navigation = [
  {
    label: "The House",
    href: "/the-house",
    columns: [{ title: "About Us", links: [
      ["Our Story", "/the-house/history"],
      ["Our Stones", "/the-house/our-stones"],
      ["Our Craftsmanship", "/the-house/craftsmanship"]
    ] }]
  },
  {
    label: "High Jewelry",
    href: "/high-jewelry",
    columns: [{ title: "By Collection", links: [
      ["Signature Diamonds", "/collections/signature-diamonds"]
    ] }]
  },
  {
    label: "Fine Jewelry",
    href: "/fine-jewelry",
    columns: [
      { title: "By Collection", links: [
        ["Diamond Cluster", "/collections/diamond-cluster"],
        ["With Love", "/collections/with-love"]
      ] },
      { title: "By Category", links: [
        ["Necklaces and Pendants", "/category/necklaces"],
        ["Rings", "/category/rings"],
        ["Earrings", "/category/earrings"],
        ["Bracelets", "/category/bracelets"],
        ["Charms", "/category/charms"]
      ] }
    ]
  },
  {
    label: "Engagement and Bridal",
    href: "/engagement-bridal",
    columns: [{ title: "Engagement & Bridal", links: [
      ["Engagement Rings", "/engagement-bridal/engagement-rings"],
      ["Wedding Bands", "/engagement-bridal/wedding-bands"],
      ["Wedding Day Jewels", "/engagement-bridal/wedding-day-jewels"],
      ["Bridal Guide", "/engagement-bridal/bridal-guide"]
    ] }]
  },
  {
    label: "Services",
    href: "/services",
    columns: [{ title: "Client Services", links: [
      ["Schedule an Appointment", "/appointment"],
      ["Request Assistance", "/assistance"],
      ["Explore our Catalogs", "/catalogs"],
      ["Product Care", "/services/product-care"],
      ["Frequently Asked Questions", "/services/faq"]
    ] }]
  }
];

export const campaigns = [
  { slug: "art-of-giving", eyebrow: "THE JEWEL BY AJAY", title: "The Joy of Giving", description: "Choose a diamond jewel to mark a day worth remembering.", cta: "Discover", href: "/high-jewelry", image: "/jewelry-collection-banner.png", imageAlt: "Diamond rings, bracelet, pendant and earrings", position: "center" },
  { slug: "enduring-romance", eyebrow: "ENGAGEMENT AND BRIDAL", title: "A Promise in Diamonds", description: "Find a ring that tells your story.", cta: "Discover", href: "/engagement-bridal", image: "/ring-hero-banner.png", imageAlt: "Diamond ring", position: "center" },
  { slug: "signature-diamonds", eyebrow: "HIGH JEWELRY", title: "Signature Diamonds", description: "Designs that let a single remarkable diamond lead.", cta: "Discover", href: "/collections/signature-diamonds", image: "/blue-diamond.png", imageAlt: "Blue diamond", position: "center" },
  { slug: "season-to-celebrate", eyebrow: "FINE JEWELRY", title: "Made to Celebrate", description: "Diamond jewelry for every celebration, large or small.", cta: "Discover", href: "/collections/diamond-cluster", image: "/bracelet-hero-banner.png", imageAlt: "Diamond bracelet", position: "center" },
  { slug: "rare-jewels", eyebrow: "COLORED DIAMONDS", title: "A World of Color", description: "Rare diamonds, chosen by The Jewel by Ajay.", cta: "Discover", href: "/high-jewelry", image: "/pink-diamond.png", imageAlt: "Pink diamond", position: "center" }
];

export const collections = [
  { slug: "signature-diamonds", name: "Signature Diamonds", segment: "high-jewelry", eyebrow: "HIGH JEWELRY", description: "Designs that let a single remarkable diamond lead.", image: "/blue-diamond.png", imageAlt: "Blue diamond" },
  { slug: "diamond-cluster", name: "Diamond Cluster", segment: "fine-jewelry", eyebrow: "FINE JEWELRY", description: "Diamonds set close together for sparkle from every angle.", image: "/bracelet-hero-banner.png", imageAlt: "Diamond bracelet" },
  { slug: "with-love", name: "With Love", segment: "fine-jewelry", eyebrow: "FINE JEWELRY", description: "Jewelry to give to the people you love.", image: "/necklace-hero-banner.png", imageAlt: "Diamond bow necklace" },
  { slug: "engagement-rings", name: "Engagement Rings", segment: "engagement-bridal", eyebrow: "ENGAGEMENT & BRIDAL", description: "Diamond rings for the moment you ask.", image: "/ring-hero-banner.png", imageAlt: "Diamond ring" },
  { slug: "wedding-bands", name: "Wedding Bands", segment: "engagement-bridal", eyebrow: "ENGAGEMENT & BRIDAL", description: "Bands made to be worn every day.", image: "/jewelry-collection-banner.png", imageAlt: "Diamond jewelry" },
  { slug: "accessories", name: "Accessories", segment: "accessories", eyebrow: "ACCESSORIES", description: "Accessories from The Jewel by Ajay.", image: "/jewelry-collection-banner.png", imageAlt: "Diamond jewelry" }
];

export const products = [
  {
    slug: "endless-love-necklace-675487",
    name: "Endless Love Necklace",
    segment: "high-jewelry",
    category: "Necklaces and Pendants",
    collection: "Winston With Love",
    reference: "675487",
    priceLabel: "Price upon request",
    metal: "Platinum and 18K rose gold",
    image: image("/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_a.png?rev=1be9cb971f5f4285b567834a21baeef1"),
    gallery: [
      image("/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_a.png?rev=1be9cb971f5f4285b567834a21baeef1"),
      image("/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_b.png?rev=c5df54eafe6b497fa6c1a3a83bf94c98")
    ],
    description: "Adapted from an archival Winston design, this diamond and ruby necklace has a signature twist motif. A perfect representation of the intertwining of two souls, it magnificently frames the neck with 104 round rubies weighing approximately 24.28 carats and 345 diamonds weighing approximately 24.70 carats."
  },
  {
    slug: "porto-cervo-necklace",
    name: "Porto Cervo Necklace",
    segment: "high-jewelry",
    category: "Necklaces and Pendants",
    collection: "Majestic Escapes",
    reference: "ME26-PORTO-CERVO",
    priceLabel: "Price upon request",
    metal: "Precious gemstones and diamonds",
    image: campaigns[0].image,
    gallery: [campaigns[0].image, campaigns[4].image],
    description: "Clear and yellow diamonds, red rubellites, orange spessartite and blue paraibas capture the color and clarity of the Mediterranean."
  },
  {
    slug: "tahiti-necklace",
    name: "Tahiti Necklace",
    segment: "high-jewelry",
    category: "Necklaces and Pendants",
    collection: "Majestic Escapes",
    reference: "ME26-TAHITI",
    priceLabel: "Price upon request",
    metal: "Sapphires, diamonds and spessartite garnets",
    image: campaigns[2].image,
    gallery: [campaigns[2].image, campaigns[4].image],
    description: "A tropical suite of sapphires, diamonds and spessartite garnets, inspired by the depth of color and emotion of Tahiti."
  },
  {
    slug: "winston-cluster-necklace",
    name: "Winston Cluster Diamond Necklace",
    segment: "fine-jewelry",
    category: "Necklaces and Pendants",
    collection: "Winston Cluster",
    reference: "HW-CLUSTER",
    priceLabel: "Price upon request",
    metal: "Platinum and diamonds",
    image: image("/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_antartica_1d.jpg?rev=56e4eb249b544f0ea6315fb7efb08377"),
    gallery: [campaigns[3].image, campaigns[0].image],
    description: "Pear-shaped, marquise and round brilliant diamonds set at varying angles create the House's signature dimensional motif."
  }
];

// Add The Jewel by Ajay's showrooms here: { id, name, city, country, region }
export const salons = [
];
