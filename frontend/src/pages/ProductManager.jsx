import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ExternalLink, ImagePlus, Pencil, Plus, Save, Search, Star, Trash2, X } from "lucide-react";
import { request, uploadImage } from "../data/adminApi.js";
import { collections } from "../data/site.js";

const segments = [["high-jewelry", "High Jewelry"], ["fine-jewelry", "Fine Jewelry"], ["engagement-bridal", "Engagement and Bridal"], ["accessories", "Accessories"]];
const categories = ["Rings", "Necklaces and Pendants", "Earrings", "Bracelets", "Charms", "Engagement Rings", "Wedding Bands", "Wedding Day Jewels", "Accessories"];
const maxImages = 8;
const emptyProduct = {
  name: "", segment: "fine-jewelry", category: "Rings", collection: "", reference: "", priceLabel: "",
  metal: "", description: "", details: "", images: [], featured: true, active: true
};

export default function ProductManager({ onChange }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setProducts((await request("/api/admin/products")).items);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => products.filter((item) => `${item.name} ${item.reference} ${item.category}`.toLowerCase().includes(query.toLowerCase())), [products, query]);
  const open = (product) => { setForm(product); setError(""); setMessage(""); window.scrollTo(0, 0); };
  const update = ({ target }) => setForm((current) => ({ ...current, [target.name]: target.type === "checkbox" ? target.checked : target.value }));
  const setImages = (change) => setForm((current) => ({ ...current, images: change(current.images) }));

  const addImages = async (event) => {
    const files = [...event.target.files];
    event.target.value = "";
    if (!files.length) return;
    setError("");
    if (form.images.length + files.length > maxImages) {
      setError(`A product can have up to ${maxImages} photos.`);
      return;
    }
    try {
      for (const [index, file] of files.entries()) {
        setBusy(`Uploading ${index + 1} of ${files.length}…`);
        const image = await uploadImage(file, "products");
        setImages((images) => [...images, image]);
      }
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setBusy("");
    }
  };

  const save = async (event) => {
    event.preventDefault();
    if (!form.images.length) {
      setError("Upload at least one photo.");
      return;
    }
    setBusy("Saving…");
    setError("");
    try {
      await request("/api/admin/products" + (form.id ? "/" + form.id : ""), { method: form.id ? "PUT" : "POST", body: JSON.stringify(form) });
      setForm(null);
      setMessage(`"${form.name}" saved.`);
      await load();
      onChange?.();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy("");
    }
  };

  const remove = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    setError("");
    setMessage("");
    try {
      await request("/api/admin/products/" + product.id, { method: "DELETE" });
      setMessage(`"${product.name}" deleted.`);
      await load();
      onChange?.();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const notices = <>
    {error && <p className="banner-message is-error" role="alert">{error}</p>}
    {message && <p className="banner-message" role="status">{message}</p>}
  </>;

  if (form) return <section className="admin-panel full-panel">
    <div className="panel-heading">
      <div><p className="admin-kicker">CATALOGUE</p><h3>{form.id ? "Edit product" : "Add product"}</h3></div>
      <button className="text-button admin-icon-text" type="button" onClick={() => setForm(null)}><ArrowLeft size={15} /> All products</button>
    </div>
    {notices}
    <form className="banner-editor" onSubmit={save}>
      <h4>Photos</h4>
      <div className="product-photos">
        {form.images.map((image, index) => <figure key={image.publicId}>
          <img src={image.url} alt={`Product photo ${index + 1}`} />
          {index === 0 ? <figcaption>Main photo</figcaption> : <button type="button" aria-label={`Make photo ${index + 1} the main photo`} title="Make main photo" onClick={() => setImages((images) => [image, ...images.filter((item) => item !== image)])}><Star size={15} /></button>}
          <button type="button" className="photo-remove" aria-label={`Remove photo ${index + 1}`} title="Remove" onClick={() => setImages((images) => images.filter((item) => item !== image))}><X size={15} /></button>
        </figure>)}
        {form.images.length < maxImages && <label className="photo-add"><ImagePlus size={22} /><span>{busy.startsWith("Uploading") ? busy : "Add photos"}</span><input type="file" accept="image/*" multiple onChange={addImages} disabled={Boolean(busy)} /></label>}
      </div>
      <div className="banner-form-grid">
        <label className="banner-field-wide">Product name<input name="name" value={form.name} onChange={update} maxLength={120} required /></label>
        <label>Show under<select name="segment" value={form.segment} onChange={update}>{segments.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <label>Category<select name="category" value={form.category} onChange={update}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label>Collection (optional)<select name="collection" value={form.collection} onChange={update}><option value="">None</option>{collections.map((item) => <option key={item.slug}>{item.name}</option>)}</select></label>
        <label>Reference number (optional)<input name="reference" value={form.reference} onChange={update} maxLength={60} /></label>
        <label>Price (optional)<input name="priceLabel" value={form.priceLabel} onChange={update} maxLength={60} placeholder="Price upon request" /></label>
        <label>Metal and stones (optional)<input name="metal" value={form.metal} onChange={update} maxLength={160} placeholder="18K yellow gold, 1.2 ct diamond" /></label>
        <label className="banner-field-wide">Description<textarea name="description" value={form.description} onChange={update} maxLength={2000} rows={4} required /></label>
        <label className="banner-field-wide">More details (optional)<textarea name="details" value={form.details} onChange={update} maxLength={2000} rows={3} /></label>
        <label className="banner-active"><input type="checkbox" name="active" checked={form.active} onChange={update} /> Show on website</label>
        <label className="banner-active"><input type="checkbox" name="featured" checked={form.featured} onChange={update} /> Feature on homepage</label>
      </div>
      <div className="banner-editor-actions">
        <button className="outline-button" type="submit" disabled={Boolean(busy)}><Save size={15} /> {busy || "Save product"}</button>
        <button className="text-button" type="button" onClick={() => setForm(null)}>Cancel</button>
      </div>
    </form>
  </section>;

  return <section className="admin-panel full-panel">
    <div className="panel-heading">
      <div><p className="admin-kicker">CATALOGUE</p><h3>All products <em>{products.length}</em></h3></div>
      <div className="panel-tools">
        <label className="admin-search"><Search size={16} /><input aria-label="Search products" placeholder="Search products" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <button className="outline-button admin-icon-text" type="button" onClick={() => open(emptyProduct)}><Plus size={15} /> Add product</button>
      </div>
    </div>
    {notices}
    {loading ? <p className="empty-state">Loading products…</p> : <div className="product-table">
      <div className="table-head"><span>PRODUCT</span><span>CATEGORY</span><span>REFERENCE</span><span>STATUS</span><span>ACTIONS</span></div>
      {filtered.map((item) => <div className="product-row" key={item.id}>
        <div className="product-name"><img src={item.image} alt="" /><strong>{item.name}</strong></div>
        <span>{item.category}</span>
        <span>{item.reference || "—"}</span>
        <b className={item.active ? "" : "is-hidden"}>{item.active ? "Published" : "Hidden"}</b>
        <div className="row-actions">
          {item.active && <a href={"/product/" + item.slug} target="_blank" rel="noreferrer" aria-label={`View ${item.name} on the website`} title="View"><ExternalLink size={16} /></a>}
          <button type="button" aria-label={`Edit ${item.name}`} title="Edit" onClick={() => open({ ...emptyProduct, ...item })}><Pencil size={16} /></button>
          <button type="button" aria-label={`Delete ${item.name}`} title="Delete" onClick={() => remove(item)}><Trash2 size={16} /></button>
        </div>
      </div>)}
      {!filtered.length && <p className="empty-state">{products.length ? "No products match your search." : "No products yet. Until you add the first one, the website shows its sample products."}</p>}
    </div>}
  </section>;
}
