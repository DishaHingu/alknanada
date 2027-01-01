import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../shared.css";
import { photo } from "../data/photos.js";

// Shows the web-sized copy of a photo and marks cut-outs, so they get a dark backdrop.
export function Photo({ src, alt = "", lazy = true }) {
  const { url, kind } = photo(src);
  return <img className={"photo photo-" + kind} src={url} alt={alt} loading={lazy ? "lazy" : undefined} />;
}

export function SectionIntro({ eyebrow, title, description, align = "center", light = false }) {
  return <div className={"section-intro align-" + align + (light ? " section-intro-light" : "")}>
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

export function CampaignCard({ item, index = 0 }) {
  return <Link className={"campaign-card campaign-card-" + (index % 3)} to={item.href || "/high-jewelry"}>
    <img src={item.image} alt="" loading="lazy" />
    <div className="campaign-card-overlay" />
    <div className="campaign-card-copy"><span className="eyebrow">{item.eyebrow || item.caption}</span><h3>{item.title || item.name}</h3><p>{item.description || item.copy}</p><span className="campaign-discover">{item.action || "Discover"} <ArrowUpRight size={15} /></span></div>
  </Link>;
}

export function CollectionCard({ item }) {
  return <Link className="collection-card" to={"/collection/" + item.slug}>
    <div className="collection-image"><Photo src={item.image} /></div>
    <div className="collection-card-copy"><span className="eyebrow">{item.caption || item.segment}</span><h3>{item.name}</h3><span className="collection-explore">Explore the collection <ArrowRight size={14} /></span></div>
  </Link>;
}

export function ProductCard({ item }) {
  return <Link className="hw-product-card" to={"/product/" + item.slug}>
    <div className="hw-product-image"><Photo src={item.image} alt={item.name} /></div>
    <div className="hw-product-copy"><span className="eyebrow">{item.category}</span><h3>{item.name}</h3><span>{item.collection}</span></div>
  </Link>;
}

export function EditorialBand({ eyebrow, title, text, image, action, href, imageSide = "right", dark = false }) {
  return <section className={"editorial-band " + imageSide + (dark ? " editorial-dark" : "")}>
    <div className="editorial-image"><Photo src={image} /></div>
    <div className="editorial-content"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{text}</p>{action && <Link className="text-link" to={href || "/the-house"}>{action}<ArrowRight size={15} /></Link>}</div>
  </section>;
}

export function PageHero({ eyebrow, title, description, image, compact = false }) {
  return <section className={"page-hero" + (compact ? " page-hero-compact" : "")}>
    {image && <div className="page-hero-image"><Photo src={image} lazy={false} /></div>}
    <div className={"page-hero-copy" + (image ? " has-image" : "")}><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>
  </section>;
}

export function FormStatus({ status }) {
  if (!status) return null;
  return <span className="form-status" role="status">{status}</span>;
}
