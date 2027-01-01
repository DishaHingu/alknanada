import { useEffect, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Sparkles } from "lucide-react";
import "./ServicePages.css";
import { assets, products } from "../data/site.js";
import { PageHero, Photo, SectionIntro } from "../components/SiteBlocks.jsx";

const serviceCopy = {
  salons: { eyebrow: "A personal welcome", title: "Visit The Jewel by Ajay", description: "See our jewelry in person." },
  appointment: { eyebrow: "A personal experience", title: "Schedule an Appointment", description: "Meet The Jewel by Ajay with a personal appointment." },
  assistance: { eyebrow: "We are here to help", title: "Request Assistance", description: "Our client services team is pleased to assist with your inquiry." },
  catalogs: { eyebrow: "The Jewel by Ajay", title: "Explore our Catalogs", description: "Discover our collections." },
  services: { eyebrow: "Client services", title: "Exceptional service, always", description: "Our team is here to help with every detail." },
  legal: { eyebrow: "The Jewel by Ajay", title: "Information and policies", description: "Our terms and policies." }
};

function SalonLocator() {
  const [city, setCity] = useState("");
  const [salons, setSalons] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let current = true;
    setLoading(true);
    fetch("/api/salons?city=" + encodeURIComponent(city)).then((response) => response.json()).then((data) => { if (current) setSalons(data.items || []); }).catch(() => { if (current) setSalons([]); }).finally(() => { if (current) setLoading(false); });
    return () => { current = false; };
  }, [city]);
  return <section className="salon-search page-shell">
    <div className="salon-search-head"><div><span className="eyebrow">Visit a salon</span><h2>See our jewelry in person.</h2><p>Book an appointment and we will help you find the right piece.</p></div>{(salons.length > 0 || city) && <label className="salon-filter"><span>City or country</span><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Search by location" /></label>}</div>
    {loading ? <p className="service-note">Finding salons…</p> : salons.length ? <div className="salon-grid">{salons.map((salon) => <article className="salon-card" key={salon.id}><MapPin size={18} /><span className="eyebrow">{salon.region}</span><h3>{salon.name}</h3><p>{salon.city}, {salon.country}</p><Link to="/appointment">Schedule an appointment <ArrowRight size={14} /></Link></article>)}</div> : city ? <div className="search-empty"><h3>No showrooms found</h3><p>Try another city or country.</p></div> : <div className="search-empty"><h3>Visits are by appointment</h3><p><Link to="/appointment">Schedule an appointment <ArrowRight size={14} /></Link></p></div>}
  </section>;
}

function RequestForm({ type }) {
  const [params] = useSearchParams();
  const product = type === "assistance" && products.find(item => item.slug === params.get("product"));
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const requestType = type === "assistance" ? "request-assistance" : "salon-appointment";
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault(); setBusy(true); setStatus("");
    try {
      const response = await fetch("/api/appointments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, requestType, product: product?.slug }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Please review your details and try again.");
      setStatus(result.message || "Thank you. Your request has been received."); setForm({ name: "", email: "", city: "" });
    } catch (error) { setStatus(error.message || "We could not connect just now. Please try again."); }
    finally { setBusy(false); }
  };
  return <section className="request-section page-shell">
    <div className="request-aside"><span className="eyebrow">A personal welcome</span><h2>{type === "assistance" ? "How may we assist you?" : "We look forward to meeting you."}</h2><p>{type === "assistance" ? "Share a few details and a member of our team will be in touch." : "Please share your city and contact information."}</p><span className="service-note"><Phone size={15} /> By appointment</span></div>
    <form className="service-form" onSubmit={submit}>
      {product && <p>{product.name} · Ref. {product.reference}</p>}
      {product && <label>Your inquiry<input name="message" required maxLength={500} value={form.message || ""} onChange={update} placeholder="What would you like to know?" /></label>}
      <label>Full name<input name="name" autoComplete="name" required value={form.name} onChange={update} placeholder="Your name" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="email@example.com" /></label>
      <label>Your city<input name="city" autoComplete="address-level2" required maxLength={80} value={form.city} onChange={update} placeholder="Your city" /></label>
      <button className="hw-button" disabled={busy}>{busy ? "Sending…" : type === "assistance" ? "Send request" : "Request an appointment"} <ArrowRight size={15} /></button>
      {status && <p className="hw-form-status" role="status">{status}</p>}
      <small>Submitting this form securely saves your request to our database.</small>
    </form>
  </section>;
}

function CatalogContent() {
  return <section className="catalog-feature page-shell"><div className="catalog-image"><Photo src={assets.ring} alt="Diamond ring" /></div><div><span className="eyebrow">Collections and stories</span><h2>Explore our jewelry.</h2><p>Browse the collections from The Jewel by Ajay.</p><Link to="/fine-jewelry" className="text-link">Explore fine jewelry <ArrowRight size={15} /></Link></div></section>;
}

function ServiceLanding({ legal = false }) {
  const links = legal ? ["Terms of Use", "Privacy Policy", "Cookie Notice", "Accessibility"] : ["Product Care", "Frequently Asked Questions", "Jewelry Care"];
  return <section className="service-link-grid page-shell">{links.map((label) => <article key={label}><span className="eyebrow">{legal ? "Legal terms" : "Client services"}</span><h2>{label}</h2><p>Find helpful information and guidance from The Jewel by Ajay.</p><Link to={legal ? "/legal/privacy" : "/services/product-care"}>Learn more <ArrowRight size={14} /></Link></article>)}</section>;
}

export function ServicePage({ type }) {
  const copy = serviceCopy[type] || serviceCopy.services;
  return <div className="service-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><span>{copy.title}</span></div><PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description} image={{ catalogs: assets.romance, appointment: "/blue-necklace-banner.png", assistance: assets.antarctica }[type] || assets.sardinia} compact={type === "appointment" || type === "assistance"} />
    {type === "salons" ? <SalonLocator /> : type === "appointment" || type === "assistance" ? <RequestForm type={type} /> : type === "catalogs" ? <CatalogContent /> : <><section className="service-intro page-shell"><SectionIntro eyebrow="The Jewel by Ajay experience" title="Care at every step" description="From your first visit to looking after your jewelry, we are here to help." /></section><ServiceLanding legal={type === "legal"} /></>}
  </div>;
}

const articles = {
  history: { title: "Our Story", subtitle: "Diamond jewelry for meaningful moments", text: ["The Jewel by Ajay creates diamond jewelry for life's most meaningful moments.", "From engagement rings to everyday pieces, we help you choose jewelry you will want to keep."] },
  "our-stones": { title: "Our Stones", subtitle: "Every piece starts with the diamond", text: ["We begin with the stone: its cut, its color and the way it catches the light.", "The design follows, so the diamond stays at the center of the finished piece."] },
  craftsmanship: { title: "Our Craftsmanship", subtitle: "Made with care", text: ["Each jewel is made with care and precision, from the setting to the final polish.", "Book an appointment to see the details up close."] }
};

export function HouseArticlePage() {
  const { topic } = useParams();
  const article = Object.hasOwn(articles, topic) ? articles[topic] : null;
  if (!article) return <Navigate to="/the-house" replace />;
  const { title, subtitle, text } = article;
  return <div className="house-article-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to="/the-house">The House</Link><span>/</span><span>{title}</span></div><PageHero eyebrow="The Jewel by Ajay" title={title} description={subtitle} image={topic === "our-stones" ? assets.iceland : assets.sardinia} /><section className="house-article-copy page-shell"><span className="eyebrow">The Jewel by Ajay</span><h2>{subtitle}</h2>{text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<Link className="text-link" to="/the-house">About The Jewel by Ajay <ArrowRight size={15} /></Link></section><section className="house-article-cta"><Sparkles size={25} /><h2>Find your next piece.</h2><Link to="/high-jewelry" className="text-link">Explore High Jewelry <ArrowRight size={15} /></Link></section></div>;
}
