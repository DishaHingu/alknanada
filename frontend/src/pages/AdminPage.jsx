import { useCallback, useEffect, useState } from "react";
import { Bell, CalendarDays, Eye, EyeOff, Gem, Images, LayoutDashboard, LogOut, Menu, MessageSquare, Package, Users, X } from "lucide-react";
import "./AdminPage.css";
import BannerManager from "./BannerManager.jsx";
import ProductManager from "./ProductManager.jsx";
import { AppointmentList, InquiryManager, SubscriberList } from "./RequestLists.jsx";

const API = "/api";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [summary, setSummary] = useState(null);
  const [section, setSection] = useState("Overview");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch(`${API}/admin/session`)
      .then((response) => {
        if (response.status === 401) return false;
        if (!response.ok) throw new Error("Could not verify the admin session.");
        return true;
      })
      .then(setAuthenticated)
      .catch((error) => setAuthError(error.message))
      .finally(() => setCheckingAuth(false));
  }, []);

  const loadSummary = useCallback(() => fetch(`${API}/admin/summary`)
    .then(async (response) => {
      if (!response.ok) throw new Error("Could not load the dashboard. Check the database connection.");
      setSummary(await response.json());
      setAuthError("");
    })
    .catch((error) => setAuthError(error.message)), []);

  useEffect(() => { if (authenticated) loadSummary(); }, [authenticated, section, loadSummary]);

  const signIn = async (event) => {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    try {
      const response = await fetch(`${API}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not sign in.");
      setPassword("");
      setShowPassword(false);
      setAuthenticated(true);
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthBusy(false);
    }
  };

  const signOut = async () => {
    try {
      await fetch(`${API}/admin/logout`, { method: "POST" });
      setAuthenticated(false);
      setSection("Overview");
    } catch (error) {
      setAuthError(error.message);
    }
  };

  const nav = [["Overview", LayoutDashboard], ["Products", Package], ["Inquiries", MessageSquare], ["Appointments", CalendarDays], ["Banners", Images], ["Subscribers", Users]];
  const newInquiries = summary?.newInquiries || 0;
  const cards = [["Products", summary?.products ?? "—", "Added by you", Gem], ["Inquiries", summary?.inquiries ?? "—", `${newInquiries} new`, MessageSquare], ["Appointments", summary?.appointments ?? "—", "Saved requests", CalendarDays], ["Subscribers", summary?.subscribers ?? "—", "Newsletter list", Users]];
  const now = new Date();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 17 ? "Good afternoon" : "Good evening";

  if (checkingAuth) return <main className="admin-login"><p>Checking admin access…</p></main>;
  if (!authenticated) return <main className="admin-login">
    <form className="admin-login-card" onSubmit={signIn}>
      <span className="admin-kicker">THE JEWEL BY AJAY</span>
      <h1>Admin sign in</h1>
      <p>Sign in to manage products, inquiries and banners.</p>
      <label htmlFor="admin-password">Admin password</label>
      <div className="admin-password">
        <input id="admin-password" type={showPassword ? "text" : "password"} autoComplete="current-password" autoCapitalize="none" spellCheck={false} value={password} onChange={(event) => setPassword(event.target.value)} required />
        <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((shown) => !shown)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
      </div>
      {authError && <p className="banner-message is-error" role="alert">{authError}</p>}
      <button className="outline-button" type="submit" disabled={authBusy}>{authBusy ? "Signing in…" : "Sign in"}</button>
    </form>
  </main>;

  return <div className="admin-app">
    <aside className={`admin-sidebar ${open ? "is-open" : ""}`}>
      <div className="admin-brand"><span className="brand-mark">AJ</span><div><strong>THE JEWEL BY AJAY</strong><small>ADMINISTRATION</small></div><button className="sidebar-close" onClick={() => setOpen(false)}><X size={18}/></button></div>
      <nav>{nav.map(([label, Icon]) => <button key={label} className={section === label ? "active" : ""} onClick={() => { setSection(label); setOpen(false); }}><Icon size={17}/><span>{label}</span>{label === "Inquiries" && newInquiries > 0 && <em aria-label={`${newInquiries} new`}>{newInquiries}</em>}</button>)}</nav>
      <div className="admin-sidebar-bottom"><button onClick={signOut}><LogOut size={17}/> Sign out</button></div>
    </aside>
    {open && <button className="admin-overlay" onClick={() => setOpen(false)} aria-label="Close menu"/>}
    <main className="admin-main">
      <header className="admin-topbar"><button className="menu-toggle" onClick={() => setOpen(true)}><Menu size={20}/></button><div><span className="admin-kicker">THE JEWEL BY AJAY</span><h1>{section}</h1></div><div className="admin-user"><button className="notification" aria-label={`${newInquiries} new inquiries`} onClick={() => setSection("Inquiries")}><Bell size={18}/>{newInquiries > 0 && <i/>}</button><div className="avatar">AD</div><span>Admin</span></div></header>
      <div className="admin-content">
        {section === "Overview" && <>
          {authError && <p className="banner-message is-error" role="alert">{authError}</p>}
          <div className="admin-welcome"><div><p className="admin-kicker">{now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p><h2>{greeting}, Admin.</h2><p>Here is today’s overview of your storefront.</p></div><a href="/" className="view-store">View storefront ↗</a></div>
          <div className="stat-grid">{cards.map(([title, value, note, Icon]) => <div className="stat-card" key={title}><div className="stat-icon"><Icon size={19}/></div><span>{title}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
          <RecentPanel title="Recent inquiries" items={summary?.recentInquiries} line={(item) => item.product.name + " · " + item.phone} empty="No inquiries yet. They appear here when a customer asks about a product." onOpen={() => setSection("Inquiries")} />
          <RecentPanel title="Recent appointments" items={summary?.recentAppointments} line={(item) => item.city + " · " + item.requestType.replaceAll("-", " ")} empty="No appointment requests yet." onOpen={() => setSection("Appointments")} />
        </>}
        {section === "Products" && <ProductManager onChange={loadSummary} />}
        {section === "Inquiries" && <InquiryManager onChange={loadSummary} />}
        {section === "Appointments" && <AppointmentList />}
        {section === "Banners" && <BannerManager />}
        {section === "Subscribers" && <SubscriberList />}
      </div>
    </main>
  </div>;
}

function RecentPanel({ title, items, line, empty, onOpen }) {
  return <section className="admin-panel">
    <div className="panel-heading"><div><p className="admin-kicker">CLIENT SERVICES</p><h3>{title}</h3></div><button className="text-button" onClick={onOpen}>View all →</button></div>
    {items?.length ? <div className="appointment-list">{items.map((item) => <div key={item.id}><div className="appointment-avatar">{item.name.slice(0, 1)}</div><div><strong>{item.name}</strong><span>{line(item)}</span></div><time>{new Date(item.createdAt).toLocaleDateString()}</time></div>)}</div> : <p className="empty-state">{empty}</p>}
  </section>;
}
