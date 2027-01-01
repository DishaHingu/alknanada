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

const categoryTitles = {
  necklaces: "Necklaces and Pendants", rings: "Rings", earrings: "Earrings", bracelets: "Bracelets", charms: "Charms",
  "engagement-rings": "Engagement Rings", "wedding-bands": "Wedding Bands", "wedding-day-jewels": "Wedding Day Jewels"
};

// null while loading. The built-in samples are only used when the server cannot be reached.
function useProducts(search, isMatch) {
  const [products, setProducts] = useState(null);
  useEffect(() => {
    let current = true;
    setProducts(null);
    fetch("/api/products?" + search)
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Products are unavailable.")))
      .then((data) => data.items)
      .catch(() => localProducts.filter(isMatch))
      .then((items) => { if (current) setProducts(items); });
    return () => { current = false; };
  }, [search]);
  return products;
}

function ProductGrid({ products, title, description }) {
  return <section className="collection-products page-shell"><SectionIntro title={title} description={description} /><div className="home-product-grid">{products.map((item) => <ProductCard item={item} key={item.slug} />)}</div></section>;
}

export default function CollectionPage({ segment: segmentOverride }) {
  const { segment: routeSegment, category } = useParams();
  const categoryTitle = Object.hasOwn(categoryTitles, category || "") ? categoryTitles[category] : "";
  const { pathname } = useLocation();
  const segment = segmentOverride || routeSegment || ({
    "high-jewelry": "high-jewelry",
    "fine-jewelry": "fine-jewelry",
    "engagement-bridal": "engagement-bridal",
    accessories: "accessories"
  }[pathname.split("/")[1]] || "high-jewelry");
  const info = segments[segment] || segments["high-jewelry"];
  const [items, setItems] = useState(localCollections.filter((item) => item.segment === segment));
  const products = useProducts(categoryTitle ? "category=" + category : "segment=" + encodeURIComponent(segment), (item) => categoryTitle ? item.category === categoryTitle : item.segment === segment);
  useEffect(() => {
    setItems(localCollections.filter((item) => item.segment === segment));
    fetch("/api/collections?segment=" + encodeURIComponent(segment)).then((response) => response.json()).then((data) => data.items?.length && setItems(data.items)).catch(() => {});
  }, [segment]);
  const heroImage = useMemo(() => (items[0] || localCollections.find((item) => item.segment === segment) || localCollections[0]).image, [items, segment]);
  return <div className="collection-page">
    <div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span>{categoryTitle && <><Link to={"/" + segment}>{info.title}</Link><span>/</span></>}<span>{categoryTitle || info.title}</span></div>
    <PageHero eyebrow={info.eyebrow} title={categoryTitle || info.title} description={info.text} image={heroImage} />
    {categoryTitle && <div className="collection-category">
      {!products ? <p className="collection-empty" role="status">Loading…</p>
        : products.length ? <ProductGrid products={products} title={"Our " + categoryTitle.toLowerCase()} description="Open any piece to see it closely and ask us about it." />
          : <div className="collection-empty"><h2>New pieces are on their way</h2><p>Tell us what you are looking for and we will help you find it.</p><Link className="hw-button" to="/assistance">Ask us</Link></div>}
    </div>}
    {!categoryTitle && <section className="collection-intro page-shell"><SectionIntro eyebrow={info.eyebrow} title={info.lead} description={info.leadText} /><div className="collection-large-grid">{items.map((item) => <CollectionCard item={item} key={item.slug} />)}</div></section>}
    {!categoryTitle && products?.length > 0 && <ProductGrid products={products} title="Discover the pieces" description="Open any piece to see it closely and ask us about it." />}
    <section className="collection-prompt"><span className="eyebrow">The Jewel by Ajay experience</span><h2>See our jewelry in person.</h2><p>Book an appointment and we will help you find the right piece.</p><Link className="text-link" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></section>
  </div>;
}

export function CollectionDetailPage() {
  const { slug } = useParams();
  const findLocal = () => localCollections.find((collection) => collection.slug === slug) || localCollections[0];
  const [item, setItem] = useState(findLocal);
  const products = useProducts("collection=" + encodeURIComponent(slug), () => false);
  useEffect(() => {
    setItem(findLocal());
    fetch("/api/collections").then((response) => response.json()).then((data) => {
      const match = data.items?.find((collection) => collection.slug === slug);
      if (match) setItem(match);
    }).catch(() => {});
  }, [slug]);
  const segmentPath = item.segment === "bridal" ? "/engagement-bridal" : "/" + item.segment;
  return <div className="collection-detail-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to={segmentPath}>{item.segment?.replaceAll("-", " ") || "Collections"}</Link><span>/</span><span>{item.name}</span></div><PageHero eyebrow={item.caption || item.eyebrow} title={item.name} description={item.copy || item.description} image={item.image} />{products?.length > 0 && <div className="collection-category"><ProductGrid products={products} title="Pieces in this collection" /></div>}<section className="collection-prompt"><span className="eyebrow">The Jewel by Ajay</span><h2>See the collection up close.</h2><p>Book an appointment to see this collection in person.</p><Link className="text-link" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></section></div>;
}
