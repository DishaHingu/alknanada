import { useEffect, useState } from "react";
import { Mail, Phone, Trash2 } from "lucide-react";
import { request } from "../data/adminApi.js";

const statuses = [["new", "New"], ["contacted", "Contacted"], ["closed", "Closed"]];
const dateTime = (value) => new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

function useList(path) {
  const [state, setState] = useState({ items: [], loading: true, error: "" });
  useEffect(() => {
    request("/api/admin/" + path)
      .then(({ items }) => setState({ items, loading: false, error: "" }))
      .catch((error) => setState({ items: [], loading: false, error: error.message }));
  }, [path]);
  return [state, setState];
}

function ListState({ loading, error, empty }) {
  if (error) return <p className="banner-message is-error" role="alert">{error}</p>;
  if (loading) return <p className="empty-state">Loading…</p>;
  return empty ? <p className="empty-state">{empty}</p> : null;
}

export function InquiryManager({ onChange }) {
  const [{ items, loading, error }, setState] = useList("inquiries");
  const [filter, setFilter] = useState("all");
  const shown = items.filter((item) => filter === "all" || item.status === filter);
  const fail = (failure) => setState((current) => ({ ...current, error: failure.message }));

  const setStatus = async (item, status) => {
    try {
      await request("/api/admin/inquiries/" + item.id, { method: "PATCH", body: JSON.stringify({ status }) });
      setState((current) => ({ ...current, error: "", items: current.items.map((entry) => entry.id === item.id ? { ...entry, status } : entry) }));
      onChange?.();
    } catch (failure) { fail(failure); }
  };
  const remove = async (item) => {
    if (!window.confirm(`Delete the inquiry from ${item.name}? This cannot be undone.`)) return;
    try {
      await request("/api/admin/inquiries/" + item.id, { method: "DELETE" });
      setState((current) => ({ ...current, error: "", items: current.items.filter((entry) => entry.id !== item.id) }));
      onChange?.();
    } catch (failure) { fail(failure); }
  };

  return <section className="admin-panel full-panel">
    <div className="panel-heading">
      <div><p className="admin-kicker">CLIENT SERVICES</p><h3>Product inquiries <em>{items.length}</em></h3></div>
      <label className="admin-filter">Show<select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All</option>{statuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
    </div>
    <ListState loading={loading} error={error} empty={!shown.length && (items.length ? "No inquiries with this status." : "No inquiries yet. They appear here when a customer asks about a product.")} />
    {shown.map((item) => <article className={"inquiry" + (item.status === "new" ? " is-new" : "")} key={item.id}>
      {item.product.image ? <img src={item.product.image} alt="" /> : <span className="inquiry-blank" />}
      <div>
        <h4>{item.name}</h4>
        <p className="inquiry-product"><a href={"/product/" + item.product.slug} target="_blank" rel="noreferrer">{item.product.name}</a>{item.product.reference && ` · Ref. ${item.product.reference}`}</p>
        {item.message && <p className="inquiry-message">{item.message}</p>}
        <p className="inquiry-contact"><a href={"tel:" + item.phone.replace(/[^\d+]/g, "")}><Phone size={14} /> {item.phone}</a>{item.email && <a href={"mailto:" + item.email}><Mail size={14} /> {item.email}</a>}</p>
      </div>
      <div className="inquiry-side">
        <time>{dateTime(item.createdAt)}</time>
        <div className="row-actions">
          <select aria-label={`Status of the inquiry from ${item.name}`} value={item.status} onChange={(event) => setStatus(item, event.target.value)}>{statuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          <button type="button" aria-label={`Delete the inquiry from ${item.name}`} title="Delete" onClick={() => remove(item)}><Trash2 size={16} /></button>
        </div>
      </div>
    </article>)}
  </section>;
}

export function AppointmentList() {
  const [{ items, loading, error }] = useList("appointments");
  return <section className="admin-panel full-panel">
    <div className="panel-heading"><div><p className="admin-kicker">CLIENT SERVICES</p><h3>Appointments and requests <em>{items.length}</em></h3></div></div>
    <ListState loading={loading} error={error} empty={!items.length && "No appointment requests yet."} />
    <div className="appointment-list">{items.map((item) => <div key={item.id}>
      <div className="appointment-avatar">{item.name.slice(0, 1)}</div>
      <div><strong>{item.name}</strong><span>{item.city} · {item.requestType === "request-assistance" ? "Request for assistance" : "Appointment"}{item.product && ` · ${item.product}`}</span><span><a href={"mailto:" + item.email}>{item.email}</a></span>{item.message && <span>{item.message}</span>}</div>
      <time>{dateTime(item.createdAt)}</time>
    </div>)}</div>
  </section>;
}

export function SubscriberList() {
  const [{ items, loading, error }] = useList("subscribers");
  return <section className="admin-panel full-panel">
    <div className="panel-heading"><div><p className="admin-kicker">NEWSLETTER</p><h3>Subscribers <em>{items.length}</em></h3></div></div>
    <ListState loading={loading} error={error} empty={!items.length && "No subscribers yet."} />
    <div className="appointment-list">{items.map((item) => <div key={item.id}><div className="appointment-avatar"><Mail size={15} /></div><strong>{item.email}</strong><time>{dateTime(item.createdAt)}</time></div>)}</div>
  </section>;
}
