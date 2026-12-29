import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../shared.css";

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
    <div className="collection-image"><img src={item.image} alt="" loading="lazy" /></div>
    <div className="collection-card-copy"><span className="eyebrow">{item.caption || item.segment}</span><h3>{item.name}</h3><span className="collection-explore">Explore the collection <ArrowRight size={14} /></span></div>
  </Link>;
}

export function ProductCard({ item }) {
  return <Link className="hw-product-card" to={"/product/" + item.slug}>
    <div className="hw-product-image"><img src={item.image} alt={item.name} loading="lazy" /><span className="product-discover">Discover <ArrowUpRight size={15} /></span></div>
    <div className="hw-product-copy"><span className="eyebrow">{item.category}</span><h3>{item.name}</h3><span>{item.collection}</span></div>
  </Link>;
}

export function EditorialBand({ eyebrow, title, text, image, action, href, imageSide = "right", dark = false }) {
  return <section className={"editorial-band " + imageSide + (dark ? " editorial-dark" : "")}>
    <div className="editorial-image"><img src={image} alt="" loading="lazy" /></div>
    <div className="editorial-content"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{text}</p>{action && <Link className="text-link" to={href || "/the-house"}>{action}<ArrowRight size={15} /></Link>}</div>
  </section>;
}

export function PageHero({ eyebrow, title, description, image, compact = false }) {
  return <section className={"page-hero" + (compact ? " page-hero-compact" : "")}>
    {image && <img className="page-hero-image" src={image} alt="" />}
    {image && <div className="page-hero-shade" />}
    <div className={"page-hero-copy" + (image ? " has-image" : "")}><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>
  </section>;
}

export function FormStatus({ status }) {
  if (!status) return null;
  return <span className="form-status" role="status">{status}</span>;
}
