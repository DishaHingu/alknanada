import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import "./HomePage.css";
import NewsletterSignup from "../components/NewsletterSignup.jsx";
import { ProductCard } from "../components/SiteBlocks.jsx";

// Shown until banners are saved in the admin page. Star positions are percentages of the photo.
const defaultBanners = [
  { slug: "necklaces", tab: "Necklaces", look: "hp-s3", focus: .5, title: "Designed to Shine", description: "A ribbon of diamonds on a fine gold chain, made for every celebration.", cta: "Explore necklaces", href: "/category/necklaces", image: "/home/necklace.webp", alt: "Gold necklace with a diamond bow", light: true, stars: [[48, 65], [73, 59]] },
  { slug: "statement", tab: "Statement", look: "hp-s4", focus: .585, title: "A Luminous Statement", description: "A brilliant diamond necklace, elevated by a striking golden centerpiece.", cta: "Explore necklaces", href: "/category/necklaces", image: "/home/statement.jpg", alt: "Diamond necklace with a yellow center stone", stars: [[59, 76], [30, 45], [87, 40]] },
  { slug: "rings", tab: "Rings", look: "hp-s1", focus: .72, title: "A Signature of Love", description: "Gold leaves and a brilliant diamond, for the question you ask only once.", cta: "Explore rings", href: "/category/rings", image: "/home/ring.jpg", alt: "Gold leaf ring with an emerald-cut diamond", light: true, stars: [[71, 36], [57, 33], [85, 58]] },
  { slug: "bracelets", tab: "Bracelets", look: "hp-s2", focus: .7, title: "A Golden Heart", description: "A line of white diamonds, drawn together by one golden stone.", cta: "Explore bracelets", href: "/category/bracelets", image: "/home/bracelet-dark.jpg", alt: "Diamond bracelet with a yellow center stone on black stone", light: true, stars: [[70, 56], [50, 48], [90, 38]] }
];

const types = [
  { name: "Rings", href: "/category/rings", image: "ring.jpg", position: "76% 40%", size: "auto 105%", background: "#020a24" },
  { name: "Necklaces", href: "/category/necklaces", image: "necklace.webp", position: "50% 78%", size: "auto 128%", background: "radial-gradient(#23279c,#07082f)" },
  { name: "Bracelets", href: "/category/bracelets", image: "bracelet-dark.jpg", position: "81% 100%", size: "auto 125%", background: "#050403" },
  { name: "Engagement rings", href: "/engagement-bridal", image: "collection.jpg", position: "53% 42%", size: "auto 135%", background: "#0a1220" },
  { name: "Colored diamonds", href: "/high-jewelry", image: "gem-pink.webp", position: "50% 50%", size: "82%", background: "radial-gradient(#7d4a86,#0c0e5f)" }
];

const gems = [
  { slug: "pink", name: "Pink", background: "#f3cdd3", text: "Soft, romantic and rarely seen. A pink stone suits rose gold and a simple setting." },
  { slug: "blue", name: "Blue", background: "#b5dbe6", text: "Cool and clear, like deep water. A blue stone looks sharpest against white metal." },
  { slug: "yellow", name: "Yellow", background: "#f3e5a4", text: "Bright as morning sun. A yellow stone glows even warmer in yellow gold." },
  { slug: "champagne", name: "Champagne", background: "#f6d3c2", text: "Warm peach light in every facet. A champagne stone flatters every skin tone." }
];

const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Hero() {
  const [banners, setBanners] = useState(defaultBanners);
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [paused, setPaused] = useState(prefersCalm);
  const show = (next) => setSlide((slide) => next === slide.active ? slide : { active: next, previous: slide.active });

  useEffect(() => {
    let current = true;
    fetch("/api/banners")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load homepage banners.");
        return response.json();
      })
      .then((data) => {
        if (current && data.items?.length) {
          setBanners(data.items);
          setSlide({ active: 0, previous: -1 });
        }
      })
      .catch((error) => console.error(error));
    return () => { current = false; };
  }, []);

  useEffect(() => {
    if (paused || banners.length < 2) return undefined;
    const timer = window.setTimeout(() => show((active + 1) % banners.length), 7000);
    return () => window.clearTimeout(timer);
  }, [active, paused, banners]);

  return <section className={"hp-hero" + (paused ? " hp-paused" : "")} aria-label="Featured banners">
    {banners.map((item, index) => {
      const Heading = index === 0 ? "h1" : "h2";
      const light = item.light || !item.look;
      return <div key={item.slug || item.id || item.title} aria-hidden={index !== active} className={`hp-slide ${item.look || "hp-custom"}${index === active ? " hp-on" : ""}${index === previous ? " hp-was" : ""}`}>
        {item.look ? <div className="hp-art" style={{ "--fx": item.focus }}>
          <img src={item.image} alt={item.alt} />
          {item.stars.map(([left, top], star) => <i className="hp-star" key={star} style={{ left: left + "%", top: top + "%", "--d": star * 1.2 + "s" }} />)}
        </div> : <img src={item.image} alt="" style={{ objectPosition: item.imagePosition }} />}
        <div className="hp-copy">
          <Heading>{item.title}</Heading>
          <p>{item.description}</p>
          <Link className={"hp-btn" + (light ? " hp-lt" : "")} to={item.href || "/high-jewelry"}>{item.cta || "Discover"}</Link>
        </div>
      </div>;
    })}
    {banners.length > 1 && <div className="hp-tabs">
      {banners.map((item, index) => <button type="button" data-i={index} key={item.slug || item.id || item.title} className={index === active ? "hp-on" : ""} aria-label={"Show banner: " + item.title} aria-pressed={index === active} onClick={() => show(index)}>{item.tab || index + 1}</button>)}
      <button type="button" aria-label={paused ? "Play banners" : "Pause banners"} onClick={() => setPaused(!paused)}>{paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}</button>
    </div>}
  </section>;
}

function JewelryTypes() {
  const row = useRef(null);
  const move = (step) => {
    const card = row.current.firstElementChild;
    row.current.scrollBy({ left: step * (card.offsetWidth + 22), behavior: prefersCalm() ? "auto" : "smooth" });
  };
  const onKeyDown = (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    move(step);
  };
  return <section className="hp-pad"><div className="hp-wrap">
    <div className="hp-head">
      <h2>Explore jewelry by type</h2>
      <div className="hp-arrows"><button type="button" aria-label="Previous types" onClick={() => move(-1)}><ArrowLeft size={18} /></button><button type="button" aria-label="Next types" onClick={() => move(1)}><ArrowRight size={18} /></button></div>
    </div>
    <div className="hp-row hp-fan" ref={row} tabIndex={0} role="group" aria-label="Jewelry types" onKeyDown={onKeyDown}>
      {types.map((item, index) => <Link className="hp-card" key={item.name} to={item.href} style={{ "--i": index }}>
        <div className="hp-pic" style={{ "--bg": item.background }}><i style={{ "--im": `url(/home/${item.image})`, "--pos": item.position, "--sz": item.size }} /></div>
        <b>{item.name}<span><ArrowUpRight size={22} /></span></b>
      </Link>)}
    </div>
  </div></section>;
}

// Products marked "Feature on homepage" in the admin page. Hidden until there are some.
function FeaturedProducts() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    let current = true;
    fetch("/api/products?featured=1")
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Could not load featured products.")))
      .then((data) => { if (current) setItems(data.items.slice(0, 8)); })
      .catch((error) => console.error(error));
    return () => { current = false; };
  }, []);
  if (!items.length) return null;
  return <section className="hp-wrap hp-new">
    <div className="hp-head"><h2>New from The Jewel by Ajay</h2></div>
    <div className="home-product-grid">{items.map((item, index) => <div className="hp-focus" key={item.slug} style={{ "--i": index % 4 }}><ProductCard item={item} /></div>)}</div>
  </section>;
}

// Gold dust drifting up over the gift photo.
function GoldDust() {
  const canvas = useRef(null);
  useEffect(() => {
    if (prefersCalm()) return undefined;
    const node = canvas.current;
    const context = node.getContext("2d");
    const specks = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), radius: .6 + Math.random() * 1.7, speed: .0003 + Math.random() * .0007, phase: Math.random() * 6 }));
    let frame = 0;
    const draw = (time) => {
      context.clearRect(0, 0, node.width, node.height);
      context.fillStyle = "#f0cf94";
      specks.forEach((speck) => {
        speck.y = speck.y < -.02 ? 1.02 : speck.y - speck.speed;
        context.globalAlpha = .25 + .6 * Math.abs(Math.sin(time / 1100 + speck.phase));
        context.beginPath();
        context.arc(speck.x * node.width + Math.sin(time / 1400 + speck.phase) * 14, speck.y * node.height, speck.radius, 0, 7);
        context.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    const size = new ResizeObserver(() => { node.width = node.clientWidth; node.height = node.clientHeight; });
    // Only animate while the banner is on screen.
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    size.observe(node);
    visible.observe(node);
    return () => { cancelAnimationFrame(frame); size.disconnect(); visible.disconnect(); };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" />;
}

const giftTitle = "Give a little brilliance";

function GiftBanner() {
  return <section className="hp-gift">
    <div className="hp-iris"><img src="/home/gift.jpg" alt="Navy gift box with a gold bow and The Jewel by Ajay logo, beside a diamond bow necklace" loading="lazy" /><GoldDust /></div>
    <div className="hp-gift-copy">
      <h2 className="hp-words" aria-label={giftTitle}>{giftTitle.split(" ").map((word, index) => <span aria-hidden="true" key={index} style={{ "--i": index }}>{word} </span>)}</h2>
      <p>Choose something they will open once and wear for years.</p>
      <Link className="hp-btn hp-lt" to="/collections/with-love">Find a gift</Link>
    </div>
  </section>;
}

function ColoredDiamonds() {
  const [active, setActive] = useState(0);
  const gem = gems[active];
  return <section className="hp-gems" style={{ "--g": gem.background }}><div className="hp-wrap">
    <div className="hp-stage hp-roll">{gems.map((item, index) => <img key={item.slug} className={index === active ? "hp-on" : ""} src={`/home/gem-${item.slug}.webp`} alt={item.name + " diamond"} aria-hidden={index !== active} loading="lazy" />)}</div>
    <div>
      <h2>{gem.name} diamond</h2>
      <p>{gem.text}</p>
      <div className="hp-pick">{gems.map((item, index) => <button type="button" key={item.slug} aria-pressed={index === active} onClick={() => setActive(index)}><img src={`/home/gem-${item.slug}.webp`} alt="" loading="lazy" /><span>{item.name}</span></button>)}</div>
    </div>
  </div></section>;
}

export default function HomePage() {
  const page = useRef(null);

  // Content is hidden for the scroll animation only once this runs.
  useEffect(() => {
    if (prefersCalm()) return undefined;
    const node = page.current;
    node.classList.add("hp-anim");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("hp-in");
      observer.unobserve(entry.target);
    }), { threshold: .15 });
    const watch = () => node.querySelectorAll(":is(.hp-fan, .hp-focus, .hp-doors, .hp-slide-in, .hp-meet, .hp-iris, .hp-words, .hp-roll, .hp-track):not(.hp-in)").forEach((item) => observer.observe(item));
    watch();
    // Featured products arrive after the first render.
    const added = new MutationObserver(watch);
    added.observe(node, { childList: true });
    return () => { observer.disconnect(); added.disconnect(); node.classList.remove("hp-anim"); };
  }, []);

  return <>
    <div className="home-page" ref={page}>
      <Hero />
      <JewelryTypes />
      <FeaturedProducts />

      <section className="hp-wrap"><div className="hp-split">
        <div className="hp-doors"><div className="hp-fill" role="img" aria-label="Two diamond rings, a pear diamond pendant and diamond stud earrings on black stone" style={{ "--im": "url(/home/story.jpg)", "--pos": "50% 60%" }} /></div>
        <div className="hp-txt hp-slide-in">
          <h2>Jewels for the days you remember</h2>
          <p>An engagement, an anniversary, a daughter's first diamonds. The Jewel by Ajay brings together rings, necklaces, bracelets and earrings for the moments that stay with a family.</p>
          <p>Take your time with each piece, compare the stones side by side and ask us anything before you choose.</p>
          <Link className="hp-btn hp-lt" to="/fine-jewelry">Explore the collections</Link>
        </div>
      </div></section>

      <section className="hp-pad hp-wrap"><div className="hp-twin hp-meet">
        <Link to="/assistance">
          <div className="hp-fill" style={{ "--im": "url(/home/ring.jpg)", "--pos": "78% 82%", "--sz": "auto 122%" }} />
          <div className="hp-lab"><h3>The leaf ring</h3><p>Warm gold, grown around a single diamond</p><span className="hp-btn">Ask about this ring</span></div>
        </Link>
        <Link to="/assistance">
          <div className="hp-fill" style={{ "--im": "url(/home/bracelet-dark.jpg)", "--pos": "82% 91%", "--sz": "auto 150%" }} />
          <div className="hp-lab"><h3>The golden heart bracelet</h3><p>One yellow stone in a river of white</p><span className="hp-btn">Ask about this bracelet</span></div>
        </Link>
      </div></section>

      <GiftBanner />
      <ColoredDiamonds />

      <section className="hp-visit hp-pad hp-track">
        <img src="/home/emblem-white.png" alt="" loading="lazy" />
        <div className="hp-wrap">
          <h2>See the diamonds in person</h2>
          <p>Tell us what you are looking for and we will set aside time, and the right pieces, for you.</p>
          <Link className="hp-btn hp-lt" to="/appointment">Book an appointment</Link>
        </div>
      </section>
    </div>
    <NewsletterSignup />
  </>;
}
