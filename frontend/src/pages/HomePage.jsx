import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import "./HomePage.css";
import NewsletterSignup from "../components/NewsletterSignup.jsx";

// Shown until banners are saved in the admin page. Star positions are percentages of the photo.
const defaultBanners = [
  { slug: "necklaces", tab: "Necklaces", look: "hp-s3", focus: .5, title: "Designed to Shine", description: "A ribbon of diamonds on a fine gold chain, made for every celebration.", cta: "Explore necklaces", href: "/category/necklaces", image: "/home/necklace.webp", alt: "Gold necklace with a diamond bow", light: true, stars: [[48, 65], [73, 59]] },
  { slug: "statement", tab: "Statement", look: "hp-s4", focus: .585, title: "A Luminous Statement", description: "A brilliant diamond necklace, elevated by a striking golden centerpiece.", cta: "Explore necklaces", href: "/category/necklaces", image: "/home/statement.jpg", alt: "Diamond necklace with a yellow center stone", stars: [[59, 76], [30, 45], [87, 40]] },
  { slug: "rings", tab: "Rings", look: "hp-s1", focus: .72, title: "A Signature of Love", description: "Gold leaves and a brilliant diamond, for the question you ask only once.", cta: "Explore rings", href: "/category/rings", image: "/home/ring.jpg", alt: "Gold leaf ring with an emerald-cut diamond", light: true, stars: [[71, 36], [57, 33], [85, 58]] },
  { slug: "bracelets", tab: "Bracelets", look: "hp-s2", focus: .67, title: "Winter, Set in Diamonds", description: "A line of white diamonds with one golden stone at its heart.", cta: "Explore bracelets", href: "/category/bracelets", image: "/home/bracelet.jpg", alt: "Diamond bracelet with a yellow center stone on snow", stars: [[67, 44], [42, 25], [87, 55]] }
];

const types = [
  { name: "Rings", href: "/category/rings", image: "ring.jpg", position: "76% 40%", size: "auto 105%", background: "#020a24" },
  { name: "Necklaces", href: "/category/necklaces", image: "necklace.webp", position: "50% 78%", size: "auto 128%", background: "radial-gradient(#8d1f38,#430a18)" },
  { name: "Bracelets", href: "/category/bracelets", image: "bracelet.jpg", position: "72% 20%", size: "auto 125%", background: "#c4def5" },
  { name: "Engagement rings", href: "/engagement-bridal", image: "collection.jpg", position: "53% 42%", size: "auto 135%", background: "#0a1220" },
  { name: "Colored diamonds", href: "/high-jewelry", image: "gem-pink.webp", position: "50% 50%", size: "82%", background: "#f3cdd3" }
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
      <h2 className="hp-rv">Explore jewelry by type</h2>
      <div className="hp-arrows"><button type="button" aria-label="Previous types" onClick={() => move(-1)}><ArrowLeft size={18} /></button><button type="button" aria-label="Next types" onClick={() => move(1)}><ArrowRight size={18} /></button></div>
    </div>
    <div className="hp-row" ref={row} tabIndex={0} role="group" aria-label="Jewelry types" onKeyDown={onKeyDown}>
      {types.map((item, index) => <Link className="hp-card hp-rv" key={item.name} to={item.href} style={{ "--dl": index * .1 + "s" }}>
        <div className="hp-pic" style={{ "--bg": item.background }}><i style={{ "--im": `url(/home/${item.image})`, "--pos": item.position, "--sz": item.size }} /></div>
        <b>{item.name}<span><ArrowUpRight size={22} /></span></b>
      </Link>)}
    </div>
  </div></section>;
}

function Snow() {
  const canvas = useRef(null);
  useEffect(() => {
    if (prefersCalm()) return undefined;
    const node = canvas.current;
    const context = node.getContext("2d");
    const flakes = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), radius: 1 + Math.random() * 2.6, speed: .0006 + Math.random() * .0012, phase: Math.random() * 6 }));
    let frame = 0;
    const draw = (time) => {
      context.clearRect(0, 0, node.width, node.height);
      context.fillStyle = "#fff";
      flakes.forEach((flake) => {
        flake.y = (flake.y + flake.speed) % 1.02;
        context.beginPath();
        context.arc(flake.x * node.width + Math.sin(time / 1400 + flake.phase) * 14, flake.y * node.height, flake.radius, 0, 7);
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

function GiftBanner() {
  return <>
    <section className="hp-gift" aria-label="Gifts">
      <svg viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#e4f1fb" d="M0 90C280 10 520 110 800 70s430-70 640 0v290H0z"/>
        <path fill="#fff" d="M0 190c260-70 560 40 830-10s420-50 610 10v170H0z"/>
      </svg>
      <img className="hp-neck" src="/home/necklace.webp" alt="Diamond bow necklace above a snowy landscape" loading="lazy" />
      <svg className="hp-box" viewBox="0 0 320 330" aria-hidden="true">
        <ellipse cx="160" cy="312" rx="158" ry="14" fill="#a9c6df"/>
        <path fill="#0b2a52" d="M20 170h280v140H20z"/>
        <path fill="#061a35" d="M235 170h65v140h-65z"/>
        <path fill="#123a6d" d="M12 150h296v30H12z"/>
        <path fill="#d6b676" d="M142 150h34v160h-34z"/>
        <path fill="#b8954f" d="M142 180h34v8h-34z"/>
        <path fill="#0f3362" d="M62 52h196v98H62z"/>
        <path fill="#08213f" d="M212 52h46v98h-46z"/>
        <path fill="#17447d" d="M54 36h212v24H54z"/>
        <path fill="#e2c78c" d="M145 36h28v114h-28z"/>
        <path fill="#e2c78c" d="M158 36C120-14 70 0 84 24c10 16 46 14 74 12zM160 36c38-50 88-36 74-12-10 16-46 14-74 12z"/>
        <path fill="#a9853f" d="M150 32c-22-22-48-24-50-12s26 14 50 12zM168 32c22-22 48-24 50-12s-26 14-50 12z"/>
        <path fill="#d6b676" d="M152 34 118 92l14 2 32-54zM166 34l36 54-15 5-29-52z"/>
        <circle cx="159" cy="35" r="11" fill="#f0dcaa"/>
        <image href="/home/emblem-gold.png" x="54" y="212" width="66" height="66"/>
      </svg>
      <Snow />
    </section>
    <div className="hp-cap hp-wrap">
      <h2 className="hp-rv">A season to give brilliance</h2>
      <p className="hp-rv">Choose something they will open once and wear for years.</p>
      <Link className="hp-btn hp-rv" to="/collections/with-love">Find a gift</Link>
    </div>
  </>;
}

function ColoredDiamonds() {
  const [active, setActive] = useState(0);
  const gem = gems[active];
  return <section className="hp-gems" style={{ "--g": gem.background }}><div className="hp-wrap">
    <div className="hp-stage">{gems.map((item, index) => <img key={item.slug} className={index === active ? "hp-on" : ""} src={`/home/gem-${item.slug}.webp`} alt={item.name + " diamond"} aria-hidden={index !== active} loading="lazy" />)}</div>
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
    }), { threshold: .08 });
    node.querySelectorAll(".hp-rv, .hp-wipe").forEach((item) => observer.observe(item));
    return () => { observer.disconnect(); node.classList.remove("hp-anim"); };
  }, []);

  return <>
    <div className="home-page" ref={page}>
      <Hero />
      <JewelryTypes />

      <section className="hp-wrap"><div className="hp-split">
        <div className="hp-wipe"><div className="hp-fill" role="img" aria-label="Diamond bracelet, rings, pendant and earrings" style={{ "--im": "url(/home/collection.jpg)", "--pos": "55% 50%" }} /></div>
        <div className="hp-txt hp-rv">
          <h2>Jewels for the days you remember</h2>
          <p>An engagement, an anniversary, a daughter's first diamonds. The Jewel by Ajay brings together rings, necklaces, bracelets and earrings for the moments that stay with a family.</p>
          <p>Take your time with each piece, compare the stones side by side and ask us anything before you choose.</p>
          <Link className="hp-btn hp-lt" to="/fine-jewelry">Explore the collections</Link>
        </div>
      </div></section>

      <section className="hp-pad hp-wrap"><div className="hp-twin">
        <Link className="hp-wipe" to="/assistance">
          <div className="hp-fill" style={{ "--im": "url(/home/ring.jpg)", "--pos": "78% 82%", "--sz": "auto 122%" }} />
          <div className="hp-lab"><h3>The leaf ring</h3><p>Warm gold, grown around a single diamond</p><span className="hp-btn">Ask about this ring</span></div>
        </Link>
        <Link className="hp-wipe" to="/assistance" style={{ "--dl": ".15s" }}>
          <div className="hp-fill" style={{ "--im": "url(/home/bracelet.jpg)", "--pos": "74% 46%", "--sz": "auto 150%" }} />
          <div className="hp-lab"><h3>The golden heart bracelet</h3><p>One yellow stone in a river of white</p><span className="hp-btn">Ask about this bracelet</span></div>
        </Link>
      </div></section>

      <GiftBanner />
      <ColoredDiamonds />

      <section className="hp-visit hp-pad">
        <img src="/home/emblem-white.png" alt="" loading="lazy" />
        <div className="hp-wrap">
          <h2 className="hp-rv">See the diamonds in person</h2>
          <p className="hp-rv">Tell us what you are looking for and we will set aside time, and the right pieces, for you.</p>
          <Link className="hp-btn hp-lt hp-rv" to="/appointment">Book an appointment</Link>
        </div>
      </section>
    </div>
    <NewsletterSignup />
  </>;
}
