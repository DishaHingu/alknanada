import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SiteHeader.css";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Headphones,
  Menu,
  Search,
  X
} from "lucide-react";

const navItems = [
  {
    label: "The House",
    to: "/the-house",
    columns: [
      { heading: "About Us", links: [["Our Story", "/the-house/history"], ["Our Stones", "/the-house/our-stones"], ["Our Craftsmanship", "/the-house/craftsmanship"]] }
    ]
  },
  {
    label: "High Jewelry",
    to: "/high-jewelry",
    columns: [
      { heading: "By Collection", links: [["Signature Diamonds", "/collections/signature-diamonds"]] }
    ]
  },
  {
    label: "Fine Jewelry",
    to: "/fine-jewelry",
    columns: [
      { heading: "By Collection", links: [["Diamond Cluster", "/collections/diamond-cluster"], ["With Love", "/collections/with-love"]] },
      { heading: "By Category", links: [["Necklaces & Pendants", "/category/necklaces"], ["Rings", "/category/rings"], ["Earrings", "/category/earrings"], ["Bracelets", "/category/bracelets"], ["Charms", "/category/charms"]] }
    ]
  },
  {
    label: "Engagement and Bridal",
    to: "/engagement-bridal",
    columns: [
      { heading: "Engagement & Bridal", links: [["Engagement Rings", "/engagement-bridal/engagement-rings"], ["Wedding Bands", "/engagement-bridal/wedding-bands"], ["Wedding Day Jewels", "/engagement-bridal/wedding-day-jewels"], ["Bridal Guide", "/engagement-bridal/bridal-guide"]] },
      { heading: "For Every Moment", links: [["Schedule an Appointment", "/appointment"]] }
    ]
  },
  {
    label: "Accessories",
    to: "/accessories",
    columns: [
      { heading: "Accessories", links: [["Discover Accessories", "/accessories"], ["About The Jewel by Ajay", "/the-house"]] }
    ]
  },
  {
    label: "Services",
    to: "/services",
    columns: [
      { heading: "Client Services", links: [["Schedule an Appointment", "/appointment"], ["Request Assistance", "/assistance"], ["Subscribe to Newsletters", "/#newsletter"], ["Product Care", "/services/product-care"], ["Frequently Asked Questions", "/services/faq"]] },
      { heading: "Resources", links: [["Explore our Catalogs", "/catalogs"]] }
    ]
  }
];

const quickLinks = [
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
  const navigate = useNavigate();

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
    <header className={"site-header hw-site-header" + (mobileOpen ? " is-menu-open" : "")} onMouseLeave={() => setActiveMenu("")}>
      {mobileOpen && <button className="hw-menu-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMenus} />}
      <div className="hw-header-topline">
        <Link to="/appointment">Book an Appointment</Link>
        <button className="hw-search-toggle" type="button" aria-label={searchOpen ? "Close search" : "Search"} aria-expanded={searchOpen} onClick={() => setSearchOpen((open) => !open)}>
          {searchOpen ? <X size={21} /> : <Search size={21} />}
        </button>
      </div>

      {searchOpen && (
        <form className="hw-search-panel" onSubmit={submitSearch} role="search">
          <label className="sr-only" htmlFor="hw-site-search">Search The Jewel by Ajay</label>
          <Search size={19} aria-hidden="true" />
          <input id="hw-site-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search The Jewel by Ajay" autoFocus />
          <button type="submit">Search <ArrowUpRight size={15} /></button>
        </form>
      )}

      <div className="hw-wordmark-row">
        <button className="hw-mobile-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Link to="/" className="hw-wordmark" aria-label="The Jewel by Ajay home" onClick={closeMenus}>
          <img src="/home/logo-white.png" alt="The Jewel by Ajay" />
        </Link>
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
                        <img src="/home/collection.jpg" alt="" />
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
