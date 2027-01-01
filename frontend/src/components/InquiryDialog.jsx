import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import "./InquiryDialog.css";
import { Photo } from "./SiteBlocks.jsx";

const emptyForm = { name: "", phone: "", email: "", message: "" };

export default function InquiryDialog({ product, open, onClose }) {
  const dialog = useRef(null);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  useEffect(() => {
    if (open) { setError(""); setSent(""); dialog.current.showModal(); }
    else dialog.current.close();
  }, [open]);

  const update = ({ target }) => setForm((current) => ({ ...current, [target.name]: target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, product: product.slug }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not send your inquiry. Please try again.");
      setSent(result.message);
      setForm(emptyForm);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  };

  return <dialog className="inquiry-dialog" ref={dialog} aria-labelledby="inquiry-title" onClose={onClose} onClick={(event) => event.target === dialog.current && onClose()}>
    <div className="inquiry-dialog-body">
      <button className="inquiry-close" type="button" aria-label="Close" onClick={onClose}><X size={20} /></button>
      <h2 id="inquiry-title">{sent ? "Inquiry sent" : "Ask about this piece"}</h2>
      <div className="inquiry-piece"><div><Photo src={product.image} /></div><p><strong>{product.name}</strong>{product.reference && <span>Ref. {product.reference}</span>}</p></div>
      {sent ? <><p role="status">{sent}</p><button className="hw-button" type="button" onClick={onClose}>Continue browsing</button></> : <form onSubmit={submit}>
        <label>Full name<input name="name" autoComplete="name" required maxLength={80} value={form.name} onChange={update} /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30} value={form.phone} onChange={update} /></label>
        <label>Email address (optional)<input name="email" type="email" autoComplete="email" maxLength={180} value={form.email} onChange={update} /></label>
        <label>Your question (optional)<textarea name="message" rows={3} maxLength={1000} value={form.message} onChange={update} placeholder="Size, price, delivery or anything else" /></label>
        {error && <p className="inquiry-error" role="alert">{error}</p>}
        <button className="hw-button" disabled={busy}>{busy ? "Sending…" : "Send inquiry"}</button>
      </form>}
    </div>
  </dialog>;
}
