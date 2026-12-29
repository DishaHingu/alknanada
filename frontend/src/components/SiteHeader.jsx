import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./SiteHeader.css";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Headphones,
  MapPin,
  Menu,
  Search,
  X
} from "lucide-react";

const navItems = [
  {
    label: "The House",
    to: "/the-house",
    columns: [
      { heading: "History & Heritage", links: [["King of Diamonds", "/the-house/king-of-diamonds"], ["The History of the House", "/the-house/history"], ["Rare Jewels of the World", "/the-house/rare-jewels"], ["Archives", "/the-house/archives"], ["Jeweler to the Stars", "/the-house/jeweler-to-the-stars"]] },
      { heading: "Our Expertise", links: [["Our Stones", "/the-house/our-stones"], ["Our Craftsmanship", "/the-house/craftsmanship"], ["Our Design", "/the-house/our-design"], ["Watchmaking & Métiers d'Art", "/the-house/watchmaking"]] }
    ]
  },
  {
    label: "High Jewelry",
    to: "/high-jewelry",
    columns: [
      { heading: "By Collection", links: [["Majestic Escapes", "/collections/majestic-escapes"], ["Winston Icons", "/collections/winston-icons"], ["New York Collection", "/collections/new-york"], ["The Incredibles", "/collections/the-incredibles"], ["Legacy Collection", "/collections/legacy"]] },
      { heading: "Discover", links: [["Talk to Me, Harry Winston", "/collections/talk-to-me"], ["Marvelous Creations", "/collections/marvelous-creations"], ["Rare Jewels of the World", "/the-house/rare-jewels"]] }
    ]
  },
  {
    label: "Fine Jewelry",
    to: "/fine-jewelry",
    columns: [
      { heading: "By Collection", links: [["Winston Cluster", "/collections/winston-cluster"], ["Lily Cluster", "/collections/lily-cluster"], ["Sunflower", "/collections/sunflower"], ["Forget-Me-Not", "/collections/forget-me-not"], ["Winston Gates", "/collections/winston-gates"]] },
      { heading: "By Category", links: [["Necklaces & Pendants", "/category/necklaces"], ["Rings", "/category/rings"], ["Earrings", "/category/earrings"], ["Bracelets", "/category/bracelets"], ["Charms", "/category/charms"]] }
    ]
  },
  {
    label: "Engagement and Bridal",
    to: "/engagement-bridal",
    columns: [
      { heading: "Engagement & Bridal", links: [["Engagement Rings", "/engagement-bridal/engagement-rings"], ["Wedding Bands", "/engagement-bridal/wedding-bands"], ["Wedding Day Jewels", "/engagement-bridal/wedding-day-jewels"], ["The Winston Bridal Guide", "/engagement-bridal/bridal-guide"]] },
      { heading: "For Every Moment", links: [["From Our Hands to Yours", "/engagement-bridal/from-our-hands"], ["Schedule an Appointment", "/appointment"]] }
    ]
  },
  {
    label: "Watches",
    to: "/timepieces",
    columns: [
      { heading: "By Collection", links: [["Ocean", "/timepieces/ocean"], ["Emerald", "/timepieces/emerald"], ["Avenue", "/timepieces/avenue"], ["Premier", "/timepieces/premier"], ["Midnight", "/timepieces/midnight"]] },
      { heading: "Explore", links: [["High Jewelry Timepieces", "/timepieces/high-jewelry"], ["Harry Winston Moments", "/timepieces/moments"], ["Watchmaking & Métiers d'Art", "/the-house/watchmaking"]] }
    ]
  },
  {
    label: "Accessories",
    to: "/accessories",
    columns: [
      { heading: "Accessories", links: [["Discover Accessories", "/accessories"], ["Explore the House", "/the-house"]] }
    ]
  },
  {
    label: "Services",
    to: "/services",
    columns: [
      { heading: "Client Services", links: [["Salon Locator", "/salon-locator"], ["Schedule an Appointment", "/appointment"], ["Request Assistance", "/assistance"], ["Subscribe to Newsletters", "/#newsletter"], ["Product Care", "/services/product-care"], ["Frequently Asked Questions", "/services/faq"]] },
      { heading: "Resources", links: [["Explore our Catalogs", "/catalogs"], ["Watch Warranty", "/services/watch-warranty"]] }
    ]
  }
];

const quickLinks = [
  { label: "Salon Locator", to: "/salon-locator", icon: MapPin },
  { label: "Schedule an Appointment", to: "/appointment", icon: CalendarDays },
  { label: "Request Assistance", to: "/assistance", icon: Headphones },
  { label: "Explore our Catalog", to: "/catalogs", icon: BookOpen }
];

export default function SiteHeader({ onSearchSubmit }) {
  const [activeMenu, setActiveMenu] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActive, setMobileActive] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("hw-drawer-open", mobileOpen);
    const closeWithEscape = (event) => event.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", closeWithEscape);
    return () => {
      document.body.classList.remove("hw-drawer-open");
      window.removeEventListener("keydown", closeWithEscape);
    };
  }, [mobileOpen]);

  const submitSearch = (event) => {
    event.preventDefault();
    const searchTerm = query.trim();
    if (!searchTerm) return;
    if (onSearchSubmit) onSearchSubmit(searchTerm);
    else navigate("/search?q=" + encodeURIComponent(searchTerm));
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const closeMenus = () => {
    setActiveMenu("");
    setMobileActive("");
    setMobileOpen(false);
  };

  return (
    <header className={"site-header hw-site-header" + (isHome ? " is-home" : "") + (isHome && scrolled ? " is-scrolled" : "") + (mobileOpen || activeMenu || searchOpen ? " is-engaged" : "") + (mobileOpen ? " is-menu-open" : "")} onMouseLeave={() => setActiveMenu("")}>
      {mobileOpen && <button className="hw-menu-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMenus} />}
      <div className="hw-header-topline">
        <Link to="/salon-locator">Find a Salon</Link>
        <button className="hw-search-toggle" type="button" aria-label={searchOpen ? "Close search" : "Search"} aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}>
          {searchOpen ? <X size={18} /> : <Search size={18} />}
          <span>Search</span>
        </button>
      </div>

      {searchOpen && (
        <form className="hw-search-panel" onSubmit={submitSearch} role="search">
          <label className="sr-only" htmlFor="hw-site-search">Search Harry Winston</label>
          <Search size={19} aria-hidden="true" />
          <input id="hw-site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Harry Winston" autoFocus />
          <button type="submit">Search <ArrowUpRight size={15} /></button>
        </form>
      )}

      <div className="hw-wordmark-row">
        <button className="hw-mobile-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Link to="/" className="hw-wordmark" aria-label="Harry Winston home" onClick={closeMenus}>
          <img src="/jewel-by-ajay-header.png" alt="The Jewel by Ajay" />
        </Link>
        <Link to="/appointment" className="hw-appointment-shortcut"><CalendarDays size={17} /><span>Appointment</span></Link>
      </div>

      <nav className={"hw-primary-nav" + (mobileOpen ? " is-open" : "")} aria-label="Main navigation">
        <div className="hw-primary-nav-inner">
          {navItems.map((item) => {
            const hasMenu = Boolean(item.columns?.length);
            const isOpen = mobileActive === item.label || activeMenu === item.label;
            return (
              <div className={"hw-nav-item" + (isOpen ? " is-active" : "")} key={item.label} onMouseEnter={() => !mobileOpen && setActiveMenu(item.label)}>
                <div className="hw-nav-item-heading">
                  <Link to={item.to} className="hw-nav-link" onClick={closeMenus}>{item.label}</Link>
                  {hasMenu && <button type="button" className="hw-nav-chevron" aria-label={"Open " + item.label + " menu"} aria-expanded={isOpen} onClick={() => {
                    if (mobileOpen) setMobileActive(isOpen ? "" : item.label);
                    else setActiveMenu(isOpen ? "" : item.label);
                  }}><ChevronDown size={13} /></button>}
                </div>
                {hasMenu && isOpen && (
                  <div className="hw-mega-menu">
                    <div className="hw-mega-columns">
                      {item.columns.map((column) => (
                        <div className="hw-mega-column" key={column.heading}>
                          <h2>{column.heading}</h2>
                          {column.links.map(([label, to]) => <Link to={to} key={label} onClick={closeMenus}>{label}<ArrowUpRight size={12} /></Link>)}
                        </div>
                      ))}
                      <Link to="/high-jewelry" className="hw-mega-feature" onClick={closeMenus}>
                        <img src="https://www.harrywinston.com/-/media/project/harry-winston/corporate/harry-winston-int/high-jewelry/majestic-escapes-by-harry-winston/plp/quote_me26_sardinia_1d.jpg?rev=65448f77f5c9413194e6cf98ae829ca1" alt="" />
                        <span>THE WORLD OF HARRY WINSTON</span>
                        <strong>Discover exceptional jewels</strong>
                      </Link>
                    </div>
                    <Link className="hw-mega-view-all" to={item.to} onClick={closeMenus}>Explore {item.label} <ArrowUpRight size={14} /></Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="hw-quick-links">
          {quickLinks.map(({ label, to, icon: Icon }) => <Link to={to} key={label} onClick={closeMenus}><Icon size={14} />{label}</Link>)}
        </div>
      </nav>
    </header>
  );
}
