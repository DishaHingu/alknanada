import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, ShieldCheck, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import "./ProductPage.css";
import { products as localProducts } from "../data/site.js";
import { Photo } from "../components/SiteBlocks.jsx";
import InquiryDialog from "../components/InquiryDialog.jsx";

export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [missing, setMissing] = useState(false);
  const [asking, setAsking] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  useEffect(() => {
    let current = true;
    setProduct(null);
    setMissing(false);
    setAsking(false);
    setActiveImage(0);
    fetch("/api/products/" + encodeURIComponent(slug))
      .then((response) => response.ok ? response.json() : Promise.reject(response))
      .then((data) => { if (current) setProduct(data.item); })
      .catch((failure) => {
        if (!current) return;
        const local = failure.status !== 404 && localProducts.find((item) => item.slug === slug);
        if (local) setProduct(local);
        else setMissing(true);
      });
    return () => { current = false; };
  }, [slug]);

  if (missing) return <div className="product-state page-shell"><h1>We could not find this piece</h1><p>It may no longer be available. Ask us about it, or browse the collections.</p><Link className="hw-button" to="/fine-jewelry">Browse fine jewelry</Link></div>;
  if (!product) return <div className="product-state page-shell" role="status">Loading…</div>;

  const gallery = product.gallery?.length ? product.gallery : [...new Set([product.image, product.secondaryImage].filter(Boolean))];
  const image = gallery[activeImage] || gallery[0];
  const segmentPath = product.segment === "bridal" ? "/engagement-bridal" : "/" + product.segment;
  return <div className="product-page">
    <div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to={segmentPath}>{product.segment.replaceAll("-", " ")}</Link><span>/</span><span>{product.name}</span></div>
    <section className="product-detail page-shell">
      <div className="product-gallery"><div className="product-main-image"><Photo src={image} alt={product.name} lazy={false} /></div>{gallery.length > 1 && <div className="product-thumbnails">{gallery.map((src, index) => <button className={activeImage === index ? "is-selected" : ""} key={src} onClick={() => setActiveImage(index)} aria-label={"View image " + (index + 1)}><Photo src={src} /></button>)}</div>}</div>
      <div className="product-detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p className="product-detail-lede">{product.description}</p><p className="product-price">{product.priceLabel || "Price upon request"}</p><div className="product-ref"><span>Reference</span><strong>{product.reference || "On request"}</strong></div><div className="product-detail-actions"><button className="hw-button" type="button" onClick={() => setAsking(true)}>Inquire about this piece</button><Link className="hw-button-outline" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></div><div className="product-service-note"><span><ShieldCheck size={16} /> Exceptional craftsmanship</span><span><Sparkles size={16} /> Rare gemstones</span></div><details className="product-details"><summary>Details</summary><p>{product.details || product.metal || product.description}</p></details>{product.metal && product.details && <details className="product-details"><summary>Metal and stones</summary><p>{product.metal}</p></details>}</div>
    </section>
    <section className="product-appointment"><span className="eyebrow">The Jewel by Ajay</span><h2>See this piece in person.</h2><p>Book an appointment to see this piece in person.</p><Link className="text-link" to="/appointment">Schedule an appointment <ArrowRight size={15} /></Link></section>
    <div className="back-to-collection page-shell"><Link to={segmentPath}><ArrowLeft size={14} /> Back to {product.segment.replaceAll("-", " ")}</Link><Link to="/appointment">Schedule an appointment <Plus size={14} /></Link></div>
    <InquiryDialog product={product} open={asking} onClose={() => setAsking(false)} />
  </div>;
}
