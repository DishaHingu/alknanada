import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Sparkles } from "lucide-react";
import "./ServicePages.css";
import { assets, products } from "../data/site.js";
import { PageHero, SectionIntro } from "../components/SiteBlocks.jsx";

const serviceCopy = {
  salons: { eyebrow: "A PERSONAL WELCOME", title: "Find My Harry Winston", description: "We look forward to welcoming you to the extraordinary world of Harry Winston." },
  appointment: { eyebrow: "A PERSONAL EXPERIENCE", title: "Schedule an Appointment", description: "Discover the world of Harry Winston with a personal appointment at one of our salons." },
  assistance: { eyebrow: "WE ARE HERE TO HELP", title: "Request Assistance", description: "Our client services team is pleased to assist with your inquiry." },
  catalogs: { eyebrow: "THE WORLD OF HARRY WINSTON", title: "Explore our Catalogs", description: "Discover the collections, stories and savoir-faire of the House." },
  services: { eyebrow: "CLIENT SERVICES", title: "Exceptional service, always", description: "Our salons and client services team are here to help with every detail." },
  legal: { eyebrow: "THE HOUSE OF HARRY WINSTON", title: "Information and policies", description: "Learn more about how we care for our clients and our House." }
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
    <div className="salon-search-head"><div><span className="eyebrow">VISIT A SALON</span><h2>Experience the House in person.</h2><p>Connect with our advisors to explore the world of Harry Winston.</p></div><label className="salon-filter"><span>City or country</span><input value={city} onChange={(event) => setCity(event.target.value)} placeholder="Search by location" /></label></div>
    {loading ? <p className="service-note">Finding salons…</p> : salons.length ? <div className="salon-grid">{salons.map((salon) => <article className="salon-card" key={salon.id}><MapPin size={18} /><span className="eyebrow">{salon.region}</span><h3>{salon.name}</h3><p>{salon.city}, {salon.country}</p><Link to="/appointment">Schedule an appointment <ArrowRight size={14} /></Link></article>)}</div> : <div className="search-empty"><h3>No salons found</h3><p>Try another city or country.</p></div>}
  </section>;
}

function RequestForm({ type }) {
  const [params] = useSearchParams();
  const product = type === "assistance" && products.find(item => item.slug === params.get("product"));
  const [form, setForm] = useState({ name: "", email: "", city: "New York" });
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
      setStatus(result.message || "Thank you. Your request has been received."); setForm({ name: "", email: "", city: "New York" });
    } catch (error) { setStatus(error.message || "We could not connect just now. Please try again."); }
    finally { setBusy(false); }
  };
  return <section className="request-section page-shell">
    <div className="request-aside"><span className="eyebrow">A PERSONAL WELCOME</span><h2>{type === "assistance" ? "How may we assist you?" : "We look forward to welcoming you."}</h2><p>{type === "assistance" ? "Share a few details and a member of our team will be in touch." : "Please share your preferred salon and contact information."}</p><span className="service-note"><Phone size={15} /> By appointment at select salons</span></div>
    <form className="service-form" onSubmit={submit}>
      {product && <p>{product.name} · Ref. {product.reference}</p>}
      {product && <label>Your inquiry<input name="message" required maxLength={500} value={form.message || ""} onChange={update} placeholder="What would you like to know?" /></label>}
      <label>Full name<input name="name" autoComplete="name" required value={form.name} onChange={update} placeholder="Your name" /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="email@example.com" /></label>
      <label>Preferred salon city<select name="city" value={form.city} onChange={update}><option>New York</option><option>Beverly Hills</option><option>London</option><option>Paris</option><option>Geneva</option><option>Tokyo</option><option>Singapore</option></select></label>
      <button className="hw-button" disabled={busy}>{busy ? "Sending…" : type === "assistance" ? "Send request" : "Request an appointment"} <ArrowRight size={15} /></button>
      {status && <p className="hw-form-status" role="status">{status}</p>}
      <small>Submitting this form sends a local demo request to the project backend.</small>
    </form>
  </section>;
}

function CatalogContent() {
  return <section className="catalog-feature page-shell"><div className="catalog-image"><img src={assets.romanceDetail} alt="Harry Winston ruby and diamond necklace" /></div><div><span className="eyebrow">COLLECTIONS AND STORIES</span><h2>A world of extraordinary jewels.</h2><p>Discover the spirit of Harry Winston through our collection stories and seasonal highlights.</p><a href="https://www.harrywinston.com/en" target="_blank" rel="noreferrer" className="text-link">Explore the House online <ArrowUpRight size={15} /></a></div></section>;
}

function ServiceLanding({ legal = false }) {
  const links = legal ? ["Terms of Use", "Privacy Policy", "Cookie Notice", "Accessibility"] : ["Product Care", "Frequently Asked Questions", "Watch Warranty", "Jewelry Care"];
  return <section className="service-link-grid page-shell">{links.map((label, index) => <article key={label}><span className="eyebrow">{legal ? "LEGAL TERMS" : "CLIENT SERVICES"} · 0{index + 1}</span><h2>{label}</h2><p>Find helpful information and guidance from the House of Harry Winston.</p><Link to={legal ? "/legal/privacy" : "/services/product-care"}>Learn more <ArrowRight size={14} /></Link></article>)}</section>;
}

export function ServicePage({ type }) {
  const copy = serviceCopy[type] || serviceCopy.services;
  return <div className="service-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><span>{copy.title}</span></div><PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description} image={type === "catalogs" ? assets.romance : assets.sardinia} compact={type === "appointment" || type === "assistance"} />
    {type === "salons" ? <SalonLocator /> : type === "appointment" || type === "assistance" ? <RequestForm type={type} /> : type === "catalogs" ? <CatalogContent /> : <><section className="service-intro page-shell"><SectionIntro eyebrow="THE HARRY WINSTON EXPERIENCE" title="A legacy of exceptional care" description="From a personal salon visit to dedicated client assistance, our teams are here to make every moment extraordinary." /></section><ServiceLanding legal={type === "legal"} /></>}
  </div>;
}

const articleTitles = {
  history: ["The History of the House", "A legacy shaped by extraordinary diamonds"],
  "king-of-diamonds": ["The King of Diamonds", "A singular vision for the world's rarest gems"],
  "rare-jewels": ["Rare Jewels of the World", "The natural wonder of extraordinary stones"],
  archives: ["The Winston Archives", "A collection of remarkable stories"],
  craftsmanship: ["Our Craftsmanship", "The art and precision behind every jewel"],
  "our-stones": ["Our Stones", "A deep respect for nature's rarest treasures"],
  "our-design": ["Our Design", "A jewel begins with the stone"],
  watchmaking: ["Watchmaking & Métiers d’Art", "Exceptional artistry, measured in time"],
  "jeweler-to-the-stars": ["Jeweler to the Stars", "A story in celebrated jewels"],
  news: ["News & Events", "Stories from the House"],
  careers: ["Careers", "Join the House of Harry Winston"],
  philanthropy: ["Philanthropy", "A lasting commitment to our community"]
};

export function HouseArticlePage() {
  const { topic = "history" } = useParams();
  const [title, subtitle] = articleTitles[topic] || [topic.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()), "Discover the world of Harry Winston"];
  return <div className="house-article-page"><div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><Link to="/the-house">The House</Link><span>/</span><span>{title}</span></div><PageHero eyebrow="THE HOUSE OF HARRY WINSTON" title={title} description={subtitle} image={topic.includes("stone") ? assets.iceland : assets.sardinia} /><section className="house-article-copy page-shell"><span className="eyebrow">NEW YORK · EST. 1932</span><h2>{subtitle}</h2><p>Since its founding, the House of Harry Winston has followed a singular belief: a jewel should reveal the natural beauty of its rarest stone. This vision has shaped a legacy of exceptional diamonds, thoughtful design and extraordinary craftsmanship.</p><p>Each creation begins with close attention to the character of the gem. The artisans of the House bring its light to life through refined techniques and a deeply considered approach.</p><Link className="text-link" to="/the-house">Discover the House <ArrowRight size={15} /></Link></section><section className="house-article-cta"><Sparkles size={25} /><h2>Exceptional by nature.</h2><Link to="/high-jewelry" className="text-link">Explore High Jewelry <ArrowRight size={15} /></Link></section></div>;
}
