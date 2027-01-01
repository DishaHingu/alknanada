import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./CollectionPage.css";
import { collections as localCollections, products as localProducts } from "../data/site.js";
import { CollectionCard, PageHero, ProductCard, SectionIntro } from "../components/SiteBlocks.jsx";

const segments = {
  "high-jewelry": { title: "High Jewelry", eyebrow: "High jewelry", text: "Statement diamond jewelry from The Jewel by Ajay.", lead: "Made to stand out", leadText: "Pieces where the diamond leads the design." },
  "fine-jewelry": { title: "Fine Jewelry", eyebrow: "Fine jewelry", text: "Diamond rings, necklaces, earrings and bracelets from The Jewel by Ajay.", lead: "Beauty in every detail", leadText: "Timeless designs for every day and every celebration." },
  "engagement-bridal": { title: "Engagement and Bridal", eyebrow: "A promise of forever", text: "Engagement rings and bridal jewelry from The Jewel by Ajay.", lead: "For life's most meaningful moments", leadText: "Explore engagement rings, wedding bands and wedding day jewels." },
  accessories: { title: "Accessories", eyebrow: "Accessories", text: "Finishing touches from The Jewel by Ajay.", lead: "The finishing touch", leadText: "Pieces to complete your look." }
};

export default function CollectionPage({ segment: segmentOverride }) {
  const { segment: routeSegment } = useParams();
  const { pathname } = useLocation();
  const segment = segmentOverride || routeSegment || ({
    "high-jewelry": "high-jewelry",
    "fine-jewelry": "fine-jewelry",
    "engagement-bridal": "engagement-bridal",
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
    {products.length > 0 && <section className="collection-products page-shell"><SectionIntro eyebrow="The collection" title="Discover exceptional creations" description="Explore diamond jewelry from The Jewel by Ajay." /><div className="home-product-grid">{products.map((item) => <ProductCard item={item} key={item.slug} />)}</div></section>}
    <section className="collection-prompt"><span className="eyebrow">The Jewel by Ajay experience</span><h2>See our jewelry in person.</h2><p>Book an appointment and we will help you find the right piece.</p><Link className="text-link" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></section>
  </div>;
}

export function CollectionDetailPage() {
  const { slug } = useParams();
  const findLocal = () => localCollections.find((collection) => collection.slug === slug) || localCollections[0];
  const [item, setItem] = useState(findLocal);
  useEffect(() => {
    setItem(findLocal());
    fetch("/api/collections").then((response) => response.json()).then((data) => {
      const match = data.items?.find((collection) => collection.slug === slug);
      if (match) setItem(match);
    }).catch(() => {});
  }, [slug]);
  const segmentPath = item.segment === "bridal" ? "/engagement-bridal" : "/" + item.segment;
  return <div className="collection-detail-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to={segmentPath}>{item.segment?.replaceAll("-", " ") || "Collections"}</Link><span>/</span><span>{item.name}</span></div><PageHero eyebrow={item.caption || item.eyebrow} title={item.name} description={item.copy || item.description} image={item.image} /><section className="collection-prompt"><span className="eyebrow">The Jewel by Ajay</span><h2>See the collection up close.</h2><p>Book an appointment to see this collection in person.</p><Link className="text-link" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></section></div>;
}
