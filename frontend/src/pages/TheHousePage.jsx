import { Link } from "react-router-dom";
import { ArrowRight, Diamond, Gem, Sparkles } from "lucide-react";
import "./TheHousePage.css";
import { EditorialBand, PageHero, SectionIntro } from "../components/SiteBlocks.jsx";
import { assets, houseStory } from "../data/site.js";

const principles = [
  { icon: Diamond, title: "Diamonds first", text: "Every piece starts with choosing the right diamond." },
  { icon: Sparkles, title: "Considered design", text: "The design follows the stone, letting its light and shape lead." },
  { icon: Gem, title: "Careful craft", text: "Each jewel is made with care and precision." }
];

export default function TheHousePage() {
  return <div className="house-page">
    <div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><span>The House</span></div>
    <PageHero eyebrow={houseStory.eyebrow} title="About The Jewel by Ajay" description="Diamond jewelry for life's most meaningful moments." image={assets.iceland} />
    <section className="house-story page-shell"><div className="house-story-wordmark">THE JEWEL<br />BY AJAY</div><div><span className="eyebrow">Our story</span><h2>{houseStory.title}</h2><p>{houseStory.description}</p><p>From engagement rings to everyday pieces, we help you choose jewelry you will want to keep.</p><Link className="text-link" to="/high-jewelry">Discover High Jewelry <ArrowRight size={15} /></Link></div></section>
    <section className="principles-section"><div className="page-shell"><SectionIntro eyebrow="Our approach" title="How we think about jewelry" description="Three things guide every piece." /><div className="principles-grid">{principles.map(({ icon: Icon, title, text }) => <article className="principle-card" key={title}><Icon size={28} strokeWidth={1.2} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <EditorialBand eyebrow="Our story" title="A love of diamonds" text="The Jewel by Ajay is built around one idea: a beautiful diamond deserves a beautiful setting." image={assets.sardinia} action="Read our story" href="/the-house/history" imageSide="left" />
    <section className="house-links page-shell"><Link to="/the-house/history"><span className="eyebrow">Our story</span><strong>Our story</strong><ArrowRight size={16} /></Link><Link to="/the-house/our-stones"><span className="eyebrow">About us</span><strong>Our stones</strong><ArrowRight size={16} /></Link><Link to="/the-house/craftsmanship"><span className="eyebrow">About us</span><strong>Our craftsmanship</strong><ArrowRight size={16} /></Link></section>
  </div>;
}
