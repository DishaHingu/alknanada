import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./CollectionPage.css";
import { collections as localCollections, products as localProducts } from "../data/site.js";
import { CollectionCard, PageHero, ProductCard, SectionIntro } from "../components/SiteBlocks.jsx";

const segments = {
  "high-jewelry": { title: "High Jewelry", eyebrow: "THE EXTRAORDINARY", text: "Harry Winston's high jewelry creations bring the breadth and creativity of the House's design legacy to life through exceptional craftsmanship and design.", lead: "Rare jewels of the world", leadText: "One-of-a-kind creations, distinguished by breathtaking gemstones and exceptional artistry." },
  "fine-jewelry": { title: "Fine Jewelry", eyebrow: "THE ART OF FINE JEWELRY", text: "Diamond jewelry designs from the House of Harry Winston reflect a longstanding tradition of creativity, rarity and quality without compromise.", lead: "An icon in every detail", leadText: "Discover the House's signature motifs and timeless designs." },
  "engagement-bridal": { title: "Engagement and Bridal", eyebrow: "A PROMISE OF FOREVER", text: "The ultimate expression of true love, Harry Winston bridal jewels feature rare diamonds selected for their exceptional beauty and brilliance.", lead: "For life's most meaningful moments", leadText: "Explore engagement rings, wedding bands and wedding day jewels." },
  timepieces: { title: "Timepieces", eyebrow: "THE ART OF TIME", text: "Imaginative designs meet exceptional watchmaking savoir-faire in the timepieces of Harry Winston.", lead: "Time, transformed", leadText: "Discover the House's Avenue, Ocean, Emerald, Premier and Midnight collections." },
  accessories: { title: "Accessories", eyebrow: "THE HOUSE OF HARRY WINSTON", text: "Discover the refined finishing touches from the House of Harry Winston.", lead: "A considered expression", leadText: "Explore a selection of pieces inspired by the House's world." }
};

export default function CollectionPage({ segment: segmentOverride }) {
  const { segment: routeSegment } = useParams();
  const { pathname } = useLocation();
  const segment = segmentOverride || routeSegment || ({
    "high-jewelry": "high-jewelry",
    "fine-jewelry": "fine-jewelry",
    "engagement-bridal": "engagement-bridal",
    timepieces: "timepieces",
    accessories: "accessories"
  }[pathname.split("/")[1]] || "high-jewelry");
  const info = segments[segment] || segments["high-jewelry"];
  const [items, setItems] = useState(localCollections.filter((item) => item.segment === segment));
  const [products, setProducts] = useState(localProducts.filter((item) => item.segment === segment));
  useEffect(() => {
    fetch("/api/collections?segment=" + encodeURIComponent(segment)).then((response) => response.json()).then((data) => data.items?.length && setItems(data.items)).catch(() => {});
    fetch("/api/products?segment=" + encodeURIComponent(segment)).then((response) => response.json()).then((data) => data.items?.length && setProducts(data.items)).catch(() => {});
  }, [segment]);
  const heroImage = useMemo(() => (items[0] || localCollections.find((item) => item.segment === segment) || localCollections[0]).image, [items, segment]);
  return <div className="collection-page">
    <div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><span>{info.title}</span></div>
    <PageHero eyebrow={info.eyebrow} title={info.title} description={info.text} image={heroImage} />
    <section className="collection-intro page-shell"><SectionIntro eyebrow={info.eyebrow} title={info.lead} description={info.leadText} /><div className="collection-large-grid">{items.map((item) => <CollectionCard item={item} key={item.slug} />)}</div></section>
    {products.length > 0 && <section className="collection-products page-shell"><SectionIntro eyebrow="THE HOUSE COLLECTION" title="Discover exceptional creations" description="Explore the artistry, rare gemstones and distinctive design of Harry Winston." /><div className="home-product-grid">{products.map((item) => <ProductCard item={item} key={item.slug} />)}</div></section>}
    <section className="collection-prompt"><span className="eyebrow">THE HARRY WINSTON EXPERIENCE</span><h2>Discover the House, in person.</h2><p>Our experts look forward to welcoming you and sharing the stories behind each extraordinary jewel.</p><Link className="text-link" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></section>
  </div>;
}

export function CollectionDetailPage() {
  const { slug } = useParams();
  const [item, setItem] = useState(localCollections.find((collection) => collection.slug === slug) || localCollections[0]);
  useEffect(() => {
    fetch("/api/collections").then((response) => response.json()).then((data) => {
      const match = data.items?.find((collection) => collection.slug === slug);
      if (match) setItem(match);
    }).catch(() => {});
  }, [slug]);
  const segmentPath = item.segment === "bridal" ? "/engagement-bridal" : "/" + item.segment;
  return <div className="collection-detail-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to={segmentPath}>{item.segment?.replaceAll("-", " ") || "Collections"}</Link><span>/</span><span>{item.name}</span></div><PageHero eyebrow={item.caption || item.eyebrow} title={item.name} description={item.copy || item.description} image={item.image} /><section className="collection-prompt"><span className="eyebrow">EXCEPTIONAL BY NATURE</span><h2>Rare beauty, considered from every angle.</h2><p>Visit a Harry Winston salon to experience this collection and learn more from our House experts.</p><Link className="text-link" to="/salon-locator">Find a salon <ArrowRight size={15} /></Link></section></div>;
}
