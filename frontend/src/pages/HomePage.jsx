import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./HomePage.css";
import { assets, campaigns as localCampaigns, products } from "../data/site.js";
import NewsletterSignup from "../components/NewsletterSignup.jsx";

const featured = products.find(item => item.slug === "endless-love-necklace");
const bannerSlugs = ["art-of-giving", "enduring-romance", "wondrous-timepieces"];
const diamondBanners = [
  { slug: "ring-collection", eyebrow: "THE JEWEL BY AJAY", title: "A Signature of Love", description: "Discover a timeless diamond ring, crafted to celebrate your most meaningful moments.", cta: "Shop Rings", href: "/fine-jewelry", image: "/ring-hero-banner.png" },
  { slug: "necklace-collection", eyebrow: "THE JEWEL BY AJAY", title: "Designed to Shine", description: "Discover timeless necklaces crafted for every celebration.", cta: "Shop Necklaces", href: "/fine-jewelry", image: "/necklace-hero-banner.png" },
  { slug: "bracelet-collection", eyebrow: "THE JEWEL BY AJAY", title: "The Art of the Bracelet", description: "A timeless diamond bracelet, designed to make every moment shine.", cta: "Shop Bracelets", href: "/fine-jewelry", image: "/bracelet-hero-banner.png" }
];

export default function HomePage() {
  const [slides, setSlides] = useState(diamondBanners);
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Hero banners are intentionally jewellery-focused for this storefront.
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 7200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const slide = slides[active] || diamondBanners[0];
  const move = (step) => setActive((current) => (current + step + slides.length) % slides.length);
  const featureCards = ["enduring-romance", "wondrous-timepieces"]
    .map((slug) => slides.find((item) => item.slug === slug))
    .filter(Boolean);
  const wideFeatures = ["season-to-celebrate", "rare-jewels"]
    .map((slug) => slides.find((item) => item.slug === slug) || localCampaigns.find((item) => item.slug === slug))
    .filter(Boolean);

  return <div className="home-page">
    <section className="hw-hero" aria-label="Harry Winston featured campaigns">
      {slides.map((item, index) => <div key={item.slug || item.title} className={"hw-hero-slide" + (index === active ? " is-active" : "")} aria-hidden={index !== active}>
        <img src={item.image} alt="" />
      </div>)}
      <div className="hw-hero-veil" />
      <div className="hw-hero-copy"><span className="eyebrow">{slide.eyebrow}</span><h1>{slide.title}</h1><p>{slide.description}</p><Link className="hw-link-light" to={slide.href || "/high-jewelry"}>{slide.action || "Discover"} <ArrowUpRight size={15} /></Link></div>
      <div className="hw-hero-controls"><button aria-label="Previous campaign" onClick={() => move(-1)}><ArrowLeft size={16} /></button><div>{slides.map((item, index) => <button aria-label={"Show campaign " + (index + 1)} key={item.slug || item.title} onClick={() => setActive(index)} className={index === active ? "selected" : ""} />)}</div><button aria-label="Next campaign" onClick={() => move(1)}><ArrowRight size={16} /></button></div>
      <Link className="hero-scroll" to="/the-house">Discover the House <span>↓</span></Link>
    </section>

    <section className="home-diamond-categories" aria-labelledby="diamond-categories-title">
      <div className="home-section-heading"><div><span className="eyebrow">THE JEWEL COLLECTION</span><h2 id="diamond-categories-title">Shop Fine Jewelry</h2></div><Link to="/fine-jewelry">View all jewelry <ArrowRight size={15} /></Link></div>
      <div className="diamond-category-grid">
        {[...products.slice(0, 4)].map((product) => <Link className="diamond-category-card" to={`/product/${product.slug}`} key={product.slug}><div><img src={product.image} alt={product.name} loading="lazy" /></div><span>{product.name}</span><ArrowUpRight size={16} /></Link>)}
      </div>
    </section>

    {featured && <section className="home-jewel" aria-labelledby="featured-jewel">
      <Link to={"/product/" + featured.slug}>
        <img src={featured.secondaryImage} alt={featured.name} loading="lazy" />
      </Link>
      <div>
        <span className="eyebrow">{featured.collection} Collection</span>
        <h2 id="featured-jewel">{featured.name}</h2>
        <p>{featured.description}</p>
        <Link className="hw-button" to={"/assistance?product=" + featured.slug}>Send Inquiry <ArrowRight size={15} /></Link>
      </div>
    </section>}

    <section className="home-feature-campaigns" aria-label="Featured collections">
      <div className="home-feature-grid">
        {featureCards.map((item) => <Link className="home-feature-card" key={item.slug} to={item.href || "/high-jewelry"}>
          <div className="home-feature-image"><img src={item.image} alt="" loading="lazy" /></div>
          <div className="home-feature-copy">
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <span>{item.cta || item.action || "Discover"}<ArrowRight size={14} /></span>
          </div>
        </Link>)}
      </div>
    </section>

    {wideFeatures.map((item) => <section className="home-season-feature" key={item.slug}>
      <Link className="home-season-card" to={item.href || "/fine-jewelry"}>
        <div className="home-season-image"><img src={item.image} alt="" loading="lazy" /></div>
        <div className="home-season-copy">
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          <span>{item.cta || item.action || "Discover"}</span>
        </div>
      </Link>
    </section>)}

    <section className="home-salon-visit">
      <div className="home-salon-visit-image"><img src={assets.salon} alt="Harry Winston salon interior" loading="lazy" /></div>
      <div className="home-salon-visit-copy">
        <h2>Find My Harry Winston</h2>
        <p>We look forward to welcoming you to the extraordinary world of Harry Winston, where our legacy becomes yours.</p>
        <Link to="/salon-locator">Find a Salon</Link>
      </div>
    </section>

    <NewsletterSignup />
  </div>;
}
