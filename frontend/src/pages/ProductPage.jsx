import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, MapPin, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import "./ProductPage.css";
import { assets, products as localProducts } from "../data/site.js";

export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(localProducts.find((item) => item.slug === slug) || localProducts[0]);
  const [activeImage, setActiveImage] = useState(0);
  const gallery = product.gallery?.length ? product.gallery : [product.image, product.secondaryImage || assets.romanceDetail];
  const image = gallery[activeImage] || gallery[0];
  const segmentPath = product.segment === "bridal" ? "/engagement-bridal" : "/" + product.segment;
  useEffect(() => {
    setActiveImage(0);
    fetch("/api/products/" + encodeURIComponent(slug)).then((response) => response.ok ? response.json() : null).then((data) => data?.item && setProduct(data.item)).catch(() => {});
  }, [slug]);
  return <div className="product-page">
    <div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to={segmentPath}>{product.segment.replaceAll("-", " ")}</Link><span>/</span><span>{product.name}</span></div>
    <section className="product-detail page-shell">
      <div className="product-gallery"><div className="product-main-image"><img src={image} alt={product.name} /></div><div className="product-thumbnails">{gallery.map((src, index) => <button className={activeImage === index ? "is-selected" : ""} key={src} onClick={() => setActiveImage(index)} aria-label={"View image " + (index + 1)}><img src={src} alt="" /></button>)}</div></div>
      <div className="product-detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p className="product-detail-lede">{product.description}</p><div className="product-ref"><span>Reference</span><strong>{product.reference || "Price upon request"}</strong></div><div className="product-detail-actions"><Link className="hw-button" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link><Link className="hw-button-outline" to="/assistance">Request assistance</Link></div><div className="product-service-note"><span><ShieldCheck size={16} /> Exceptional craftsmanship</span><span><Sparkles size={16} /> Rare gemstones</span></div><details className="product-details"><summary>Details</summary><p>{product.details || product.metal || product.description}</p></details><details className="product-details"><summary>Discover the collection</summary><p>{product.collection} {product.description}</p></details></div>
    </section>
    <section className="product-appointment"><span className="eyebrow">EXPERIENCE THE HOUSE</span><h2>Discover this creation in person.</h2><p>Our experts look forward to welcoming you to a Harry Winston salon.</p><Link className="text-link" to="/salon-locator"><MapPin size={15} /> Find a salon <ArrowRight size={15} /></Link></section>
    <div className="back-to-collection page-shell"><Link to={segmentPath}><ArrowLeft size={14} /> Back to {product.segment.replaceAll("-", " ")}</Link><Link to="/appointment">Schedule an appointment <Plus size={14} /></Link></div>
  </div>;
}

