import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import "./ProductPage.css";
import { products as localProducts } from "../data/site.js";
import { Photo } from "../components/SiteBlocks.jsx";

export default function ProductPage() {
  const { slug } = useParams();
  const findLocal = () => localProducts.find((item) => item.slug === slug) || localProducts[0];
  const [product, setProduct] = useState(findLocal);
  const [activeImage, setActiveImage] = useState(0);
  const gallery = product.gallery?.length ? product.gallery : [...new Set([product.image, product.secondaryImage].filter(Boolean))];
  const image = gallery[activeImage] || gallery[0];
  const segmentPath = product.segment === "bridal" ? "/engagement-bridal" : "/" + product.segment;
  useEffect(() => {
    setProduct(findLocal());
    setActiveImage(0);
    fetch("/api/products/" + encodeURIComponent(slug)).then((response) => response.ok ? response.json() : null).then((data) => data?.item && setProduct(data.item)).catch(() => {});
  }, [slug]);
  return <div className="product-page">
    <div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to={segmentPath}>{product.segment.replaceAll("-", " ")}</Link><span>/</span><span>{product.name}</span></div>
    <section className="product-detail page-shell">
      <div className="product-gallery"><div className="product-main-image"><Photo src={image} alt={product.name} lazy={false} /></div>{gallery.length > 1 && <div className="product-thumbnails">{gallery.map((src, index) => <button className={activeImage === index ? "is-selected" : ""} key={src} onClick={() => setActiveImage(index)} aria-label={"View image " + (index + 1)}><Photo src={src} /></button>)}</div>}</div>
      <div className="product-detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p className="product-detail-lede">{product.description}</p><div className="product-ref"><span>Reference</span><strong>{product.reference || "Price upon request"}</strong></div><div className="product-detail-actions"><Link className="hw-button" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link><Link className="hw-button-outline" to="/assistance">Request assistance</Link></div><div className="product-service-note"><span><ShieldCheck size={16} /> Exceptional craftsmanship</span><span><Sparkles size={16} /> Rare gemstones</span></div><details className="product-details"><summary>Details</summary><p>{product.details || product.metal || product.description}</p></details><details className="product-details"><summary>Discover the collection</summary><p>{product.collection} {product.description}</p></details></div>
    </section>
    <section className="product-appointment"><span className="eyebrow">The Jewel by Ajay</span><h2>See this piece in person.</h2><p>Book an appointment to see this piece in person.</p><Link className="text-link" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></section>
    <div className="back-to-collection page-shell"><Link to={segmentPath}><ArrowLeft size={14} /> Back to {product.segment.replaceAll("-", " ")}</Link><Link to="/appointment">Schedule an appointment <Plus size={14} /></Link></div>
  </div>;
}

