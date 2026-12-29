import { Link } from "react-router-dom";
import { ArrowRight, Diamond, Gem, Sparkles } from "lucide-react";
import "./TheHousePage.css";
import { EditorialBand, PageHero, SectionIntro } from "../components/SiteBlocks.jsx";
import { assets, houseStory } from "../data/site.js";

const principles = [
  { icon: Diamond, title: "The world's rarest gems", text: "The House seeks extraordinary diamonds and colored gemstones for their natural beauty and distinction." },
  { icon: Sparkles, title: "A singular vision", text: "Every design begins with the character of the stone, allowing its light and form to lead." },
  { icon: Gem, title: "Uncompromising craft", text: "Generations of artisans bring each jewel to life with exceptional care and precision." }
];

export default function TheHousePage() {
  return <div className="house-page">
    <div className="breadcrumb page-shell"><Link to="/">Home</Link><span>/</span><span>The House</span></div>
    <PageHero eyebrow={houseStory.eyebrow} title="The House of Harry Winston" description="An enduring legacy of extraordinary diamonds and exceptional craftsmanship." image={assets.iceland} />
    <section className="house-story page-shell"><div className="house-story-wordmark">HARRY<br />WINSTON</div><div><span className="eyebrow">NEW YORK · EST. 1932</span><h2>{houseStory.title}</h2><p>{houseStory.description}</p><p>From the first extraordinary stones discovered by Mr. Winston to the creations of today, the House continues to let rare gems guide its imagination.</p><Link className="text-link" to="/high-jewelry">Discover High Jewelry <ArrowRight size={15} /></Link></div></section>
    <section className="principles-section"><div className="page-shell"><SectionIntro eyebrow="THE WINSTON WAY" title="A philosophy of exceptional beauty" description="An approach guided by the character of each rare stone." /><div className="principles-grid">{principles.map(({ icon: Icon, title, text }) => <article className="principle-card" key={title}><Icon size={28} strokeWidth={1.2} /><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <EditorialBand eyebrow="OUR HISTORY & HERITAGE" title="A passion that shaped a House" text="Known as the King of Diamonds, Harry Winston shared his passion for the world's most celebrated stones and created a House guided by their natural brilliance." image={assets.sardinia} action="Explore our history" href="/the-house/history" imageSide="left" dark />
    <section className="house-links page-shell"><Link to="/the-house/history"><span className="eyebrow">HISTORY & HERITAGE</span><strong>The history of the House</strong><ArrowRight size={16} /></Link><Link to="/the-house/our-stones"><span className="eyebrow">OUR EXPERTISE</span><strong>Our stones</strong><ArrowRight size={16} /></Link><Link to="/the-house/craftsmanship"><span className="eyebrow">OUR EXPERTISE</span><strong>Our craftsmanship</strong><ArrowRight size={16} /></Link></section>
  </div>;
}
