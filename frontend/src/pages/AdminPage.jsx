import { useEffect, useMemo, useState } from "react";
import { BarChart3, Bell, CalendarDays, Gem, LayoutDashboard, LogOut, Menu, Package, Search, Settings, Users, X } from "lucide-react";
import "./AdminPage.css";

const API = "http://localhost:4001/api";

export default function AdminPage() {
  const [summary, setSummary] = useState(null);
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [section, setSection] = useState("Overview");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    Promise.all([fetch(`${API}/admin/summary`).then((r) => r.json()), fetch(`${API}/products`).then((r) => r.json())])
      .then(([stats, catalog]) => { setSummary(stats); setProducts(catalog.items || []); });
  }, []);

  const filtered = useMemo(() => products.filter((p) => `${p.name} ${p.reference} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  const nav = [["Overview", LayoutDashboard], ["Products", Package], ["Appointments", CalendarDays], ["Customers", Users], ["Analytics", BarChart3], ["Settings", Settings]];
  const cards = [["Total Products", summary?.products ?? "—", "Live catalogue", Gem], ["Collections", summary?.collections ?? "—", "Curated ranges", Package], ["Appointments", summary?.appointments ?? "—", "Local requests", CalendarDays], ["Subscribers", summary?.subscribers ?? "—", "Newsletter list", Bell]];

  return <div className="admin-app">
    <aside className={`admin-sidebar ${open ? "is-open" : ""}`}>
      <div className="admin-brand"><span className="brand-mark">HW</span><div><strong>HARRY WINSTON</strong><small>ADMINISTRATION</small></div><button className="sidebar-close" onClick={() => setOpen(false)}><X size={18}/></button></div>
      <nav>{nav.map(([label, Icon]) => <button key={label} className={section === label ? "active" : ""} onClick={() => { setSection(label); setOpen(false); }}><Icon size={17}/><span>{label}</span></button>)}</nav>
      <div className="admin-sidebar-bottom"><button><LogOut size={17}/> Sign out</button></div>
    </aside>
    {open && <button className="admin-overlay" onClick={() => setOpen(false)} aria-label="Close menu"/>}
    <main className="admin-main">
      <header className="admin-topbar"><button className="menu-toggle" onClick={() => setOpen(true)}><Menu size={20}/></button><div><span className="admin-kicker">THE HOUSE OF HARRY WINSTON</span><h1>{section}</h1></div><div className="admin-user"><span className="notification"><Bell size={18}/><i/></span><div className="avatar">AD</div><span>Admin</span></div></header>
      <div className="admin-content">
        {section === "Overview" && <>
          <div className="admin-welcome"><div><p className="admin-kicker">MONDAY, DECEMBER 16, 2026</p><h2>Good morning, Admin.</h2><p>Here is today’s overview of your storefront.</p></div><a href="/" className="view-store">View storefront ↗</a></div>
          <div className="stat-grid">{cards.map(([title, value, note, Icon]) => <div className="stat-card" key={title}><div className="stat-icon"><Icon size={19}/></div><span>{title}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
          <section className="admin-panel"><div className="panel-heading"><div><p className="admin-kicker">CATALOGUE</p><h3>Product catalogue</h3></div><button className="outline-button" onClick={() => setSection("Products")}>Manage products</button></div><ProductTable products={products.slice(0, 5)} /></section>
          <section className="admin-panel"><div className="panel-heading"><div><p className="admin-kicker">CLIENT SERVICES</p><h3>Recent appointments</h3></div><button className="text-button" onClick={() => setSection("Appointments")}>View all →</button></div>{summary?.recentAppointments?.length ? <div className="appointment-list">{summary.recentAppointments.map((item) => <div key={item.id}><div className="appointment-avatar">{item.name.slice(0, 1)}</div><div><strong>{item.name}</strong><span>{item.city} · {item.requestType.replaceAll("-", " ")}</span></div><time>{new Date(item.createdAt).toLocaleDateString()}</time></div>)}</div> : <p className="empty-state">No appointment requests yet. They will appear here when submitted from the storefront.</p>}</section>
        </>}
        {section === "Products" && <section className="admin-panel full-panel"><div className="panel-heading"><div><p className="admin-kicker">CATALOGUE</p><h3>All products <em>{products.length}</em></h3></div><label className="admin-search"><Search size={16}/><input placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)}/></label></div><ProductTable products={filtered} /></section>}
        {section !== "Overview" && section !== "Products" && <section className="admin-panel empty-section"><div className="stat-icon"><Settings size={22}/></div><h3>{section} workspace</h3><p>This local demo section is ready for your next management workflow.</p></section>}
      </div>
    </main>
  </div>;
}

function ProductTable({ products }) { return <div className="product-table"><div className="table-head"><span>PRODUCT</span><span>CATEGORY</span><span>REFERENCE</span><span>STATUS</span></div>{products.map((p) => <div className="product-row" key={p.slug}><div className="product-name"><img src={p.image} alt=""/><strong>{p.name}</strong></div><span>{p.category}</span><span>{p.reference}</span><b>Published</b></div>)}{!products.length && <p className="empty-state">No products match your search.</p>}</div>; }
