const mediaRoot = "https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int";

const image = (path) => mediaRoot + "/" + path;

export const navigation = [
  {
    label: "The House",
    href: "/the-house",
    columns: [
      { title: "History & Heritage", links: [
        ["King of Diamonds", "/the-house/king-of-diamonds"],
        ["The History of the House", "/the-house/history"],
        ["Rare Jewels of the World", "/the-house/rare-jewels"],
        ["Archives", "/the-house/archives"],
        ["Jeweler to the Stars", "/the-house/jeweler-to-the-stars"],
        ["News & Events", "/the-house/news"]
      ] },
      { title: "Expertise", links: [
        ["Our Stones", "/the-house/our-stones"],
        ["Our Craftsmanship", "/the-house/craftsmanship"],
        ["Our Design", "/the-house/our-design"],
        ["Watchmaking and Métiers d'Art", "/the-house/watchmaking"]
      ] }
    ]
  },
  {
    label: "High Jewelry",
    href: "/high-jewelry",
    columns: [{ title: "By Collection", links: [
      ["Majestic Escapes", "/collections/majestic-escapes"],
      ["Talk to Me, Harry Winston", "/collections/talk-to-me"],
      ["Marvelous Creations", "/collections/marvelous-creations"],
      ["New York", "/collections/new-york"],
      ["The Incredibles", "/collections/the-incredibles"],
      ["Winston Icons", "/collections/winston-icons"],
      ["Legacy", "/collections/legacy"]
    ] }]
  },
  {
    label: "Fine Jewelry",
    href: "/fine-jewelry",
    columns: [
      { title: "By Collection", links: [
        ["Winston Cluster", "/collections/winston-cluster"],
        ["Lily Cluster", "/collections/lily-cluster"],
        ["Sunflower", "/collections/sunflower"],
        ["Forget-Me-Not", "/collections/forget-me-not"],
        ["Classics", "/collections/classics"],
        ["Winston Gates", "/collections/winston-gates"]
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
      ["Engagement Rings", "/engagement-rings"],
      ["Wedding Bands", "/wedding-bands"],
      ["Wedding Day Jewels", "/wedding-day-jewels"],
      ["The Winston Bridal Guide", "/bridal-guide"],
      ["From Our Hands to Yours", "/from-our-hands"]
    ] }]
  },
  {
    label: "Watches",
    href: "/timepieces",
    columns: [{ title: "By Collection", links: [
      ["High Jewelry Timepieces", "/timepieces/high-jewelry"],
      ["Ocean", "/timepieces/ocean"],
      ["Emerald", "/timepieces/emerald"],
      ["Avenue", "/timepieces/avenue"],
      ["Premier", "/timepieces/premier"],
      ["Midnight", "/timepieces/midnight"],
      ["Harry Winston Moments", "/timepieces/moments"]
    ] }]
  },
  {
    label: "Services",
    href: "/services",
    columns: [{ title: "Client Services", links: [
      ["Salon Locator", "/salon-locator"],
      ["Schedule an Appointment", "/appointment"],
      ["Request Assistance", "/assistance"],
      ["Explore our Catalogs", "/catalogs"],
      ["Product Care", "/services/product-care"],
      ["Frequently Asked Questions", "/services/faq"]
    ] }]
  }
];

export const campaigns = [
  {
    slug: "art-of-giving",
    eyebrow: "A GIFT TO TREASURE",
    title: "The Art of Giving",
    description: "Celebrate those closest to you with exceptional jewels and timepieces they can treasure for a lifetime.",
    cta: "Discover",
    href: "/high-jewelry",
    image: image("/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_sardinia_1d.jpg?rev=65448f77f5c9413194e6cf98ae829ca1"),
    imageAlt: "Exceptional high jewelry by Harry Winston",
    position: "center"
  },
  {
    slug: "enduring-romance",
    eyebrow: "CELEBRATE LOVE",
    title: "An Enduring Romance",
    description: "Find exceptional jewels to celebrate the season of romance.",
    cta: "Discover",
    href: "/engagement-bridal",
    image: image("/high-jewelry/winston-with-love/endless-love-necklace/prod_wwl_purple_a.png?rev=1be9cb971f5f4285b567834a21baeef1"),
    imageAlt: "Endless Love diamond and ruby necklace",
    position: "center"
  },
  {
    slug: "wondrous-timepieces",
    eyebrow: "HARRY WINSTON TIMEPIECES",
    title: "Wondrous Timepieces",
    description: "Give the gift of timeless elegance.",
    cta: "Discover",
    href: "/timepieces",
    image: image("/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_tahiti_1d.jpg?rev=924e57b532964c80848e7b12d1c67783"),
    imageAlt: "Harry Winston timepiece and high jewelry",
    position: "center"
  },
  {
    slug: "season-to-celebrate",
    eyebrow: "A HOUSE ICON",
    title: "A Season to Celebrate",
    description: "The iconic Cluster Collection is inspired by the snow glistening on a holly wreath. Leaves of diamonds nestled into organic arrangements create the collection’s enduring elegance.",
    cta: "Discover",
    href: "/collections/winston-cluster",
    image: image("/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_antartica_1d.jpg?rev=56e4eb249b544f0ea6315fb7efb08377"),
    imageAlt: "Diamond jewels inspired by winter",
    position: "center"
  },
  {
    slug: "rare-jewels",
    eyebrow: "THE HOUSE OF HARRY WINSTON",
    title: "Rare Jewels of the World",
    description: "Discover Harry Winston Rare Jewels of the World.",
    cta: "Discover",
    href: "/the-house/rare-jewels",
    image: image("/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_iceland_1d.jpg?rev=0e674187f7b240ffbb0add7dc5f1c151"),
    imageAlt: "Rare high jewelry from Harry Winston",
    position: "center"
  }
];

export const collections = [
  { slug: "majestic-escapes", name: "Majestic Escapes", segment: "high-jewelry", eyebrow: "HIGH JEWELRY", description: "Inspired by the world's most captivating destinations, a bejeweled journey from pristine beaches to snow-capped mountains.", image: campaigns[0].image, imageAlt: "Harry Winston Majestic Escapes jewels" },
  { slug: "winston-icons", name: "Winston Icons", segment: "high-jewelry", eyebrow: "HIGH JEWELRY", description: "Magnificent diamonds take center stage in the House's most iconic design motifs.", image: campaigns[4].image, imageAlt: "Harry Winston iconic diamonds" },
  { slug: "winston-cluster", name: "Winston Cluster", segment: "fine-jewelry", eyebrow: "FINE JEWELRY", description: "Varying diamond cuts are paired together in three-dimensional jewels full of brilliance.", image: campaigns[3].image, imageAlt: "Harry Winston Winston Cluster diamond necklace" },
  { slug: "lily-cluster", name: "Lily Cluster", segment: "fine-jewelry", eyebrow: "FINE JEWELRY", description: "Sculptured designs reimagine the elegant fluidity of lilies as they take shape.", image: campaigns[4].image, imageAlt: "Harry Winston Lily Cluster jewelry" },
  { slug: "engagement-rings", name: "Engagement Rings", segment: "bridal", eyebrow: "ENGAGEMENT & BRIDAL", description: "Rare diamonds, expertly set in platinum, to create a superlative jewel that shines with maximum brilliance.", image: campaigns[1].image, imageAlt: "Harry Winston bridal jewelry" },
  { slug: "wedding-bands", name: "Wedding Bands", segment: "bridal", eyebrow: "ENGAGEMENT & BRIDAL", description: "A tribute to the House's enduring love affair with the world's most incredible diamonds.", image: campaigns[1].image, imageAlt: "Harry Winston wedding bands" },
  { slug: "timepieces", name: "Wondrous Timepieces", segment: "timepieces", eyebrow: "TIMEPIECES", description: "A collection of exceptional timepieces, where technical artistry meets timeless elegance.", image: campaigns[2].image, imageAlt: "Harry Winston timepiece" },
  { slug: "accessories", name: "Accessories", segment: "accessories", eyebrow: "ACCESSORIES", description: "Explore refined accessories from the House of Harry Winston.", image: campaigns[3].image, imageAlt: "Harry Winston collection" }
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

export const salons = [
  { id: "new-york", name: "New York Salon", city: "New York", country: "United States", region: "North America" },
  { id: "beverly-hills", name: "Beverly Hills Salon", city: "Beverly Hills", country: "United States", region: "North America" },
  { id: "london", name: "London Salon", city: "London", country: "United Kingdom", region: "Europe" },
  { id: "paris", name: "Paris Salon", city: "Paris", country: "France", region: "Europe" },
  { id: "geneva", name: "Geneva Salon", city: "Geneva", country: "Switzerland", region: "Europe" },
  { id: "tokyo", name: "Tokyo Salon", city: "Tokyo", country: "Japan", region: "Asia Pacific" },
  { id: "singapore", name: "Singapore Salon", city: "Singapore", country: "Singapore", region: "Asia Pacific" }
];
