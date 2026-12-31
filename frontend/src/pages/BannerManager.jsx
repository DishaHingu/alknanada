import { useEffect, useState } from "react";
import { ImagePlus, Pencil, Plus, Save, Trash2, Upload, X } from "lucide-react";

const emptyBanner = {
  eyebrow: "THE JEWEL BY AJAY",
  title: "",
  description: "",
  cta: "Discover",
  href: "/fine-jewelry",
  image: "",
  imagePublicId: "",
  imagePosition: "right center",
  order: 1,
  active: true
};

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "The request could not be completed.");
  return result;
}

export default function BannerManager() {
  const [banners, setBanners] = useState([]);
  const [form, setForm] = useState(emptyBanner);
  const [editingId, setEditingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadBanners = async () => {
    setLoading(true);
    try {
      const data = await request("/api/admin/banners");
      setBanners(data.items || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBanners(); }, []);

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setMessage("");
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Choose an image smaller than 10 MB.");
      return;
    }

    setBusy(true);
    try {
      const signed = await request("/api/admin/cloudinary-signature", { method: "POST", body: "{}" });
      const uploadData = new FormData();
      uploadData.append("file", file);
      uploadData.append("api_key", signed.apiKey);
      uploadData.append("timestamp", String(signed.timestamp));
      uploadData.append("folder", signed.folder);
      uploadData.append("signature", signed.signature);

      const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${signed.cloudName}/image/upload`, {
        method: "POST",
        body: uploadData
      });
      const uploaded = await uploadResponse.json();
      if (!uploadResponse.ok) throw new Error(uploaded.error?.message || "Cloudinary could not upload this image.");

      setForm((current) => ({ ...current, image: uploaded.secure_url, imagePublicId: uploaded.public_id }));
      setMessage("Image uploaded. Save the banner to publish it.");
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  };

  const saveBanner = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await request(editingId ? `/api/admin/banners/${editingId}` : "/api/admin/banners", {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify({ ...form, order: Number(form.order) })
      });
      setMessage("Banner saved.");
      setForm(emptyBanner);
      setEditingId("");
      await loadBanners();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
    }
  };

  const editBanner = (banner) => {
    setEditingId(banner.id);
    setForm({ ...emptyBanner, ...banner });
    setError("");
    setMessage("");
  };

  const deleteBanner = async (banner) => {
    if (!window.confirm(`Delete "${banner.title}"?`)) return;
    setError("");
    setMessage("");
    try {
      await request(`/api/admin/banners/${banner.id}`, { method: "DELETE" });
      setMessage("Banner deleted.");
      if (editingId === banner.id) {
        setEditingId("");
        setForm(emptyBanner);
      }
      await loadBanners();
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const cancelEdit = () => {
    setEditingId("");
    setForm(emptyBanner);
    setError("");
    setMessage("");
  };

  return <section className="admin-panel banner-manager">
    <div className="panel-heading">
      <div><p className="admin-kicker">HOMEPAGE</p><h3>Hero banners</h3></div>
      <button className="outline-button" type="button" onClick={cancelEdit}><Plus size={15} /> New banner</button>
    </div>
    <p className="banner-manager-intro">Upload images directly to your Cloudinary account, then arrange the active slides shown on your homepage.</p>
    {error && <p className="banner-message is-error" role="alert">{error}</p>}
    {message && <p className="banner-message" role="status">{message}</p>}

    <form className="banner-editor" onSubmit={saveBanner}>
      <h4>{editingId ? "Edit banner" : "Create banner"}</h4>
      <label className="banner-upload">
        <ImagePlus size={19} />
        <span>{busy ? "Uploading…" : "Upload image to Cloudinary"}</span>
        <input type="file" accept="image/*" onChange={uploadImage} disabled={busy} />
      </label>
      {form.image && <img className="banner-preview" src={form.image} alt="Selected banner preview" />}
      <div className="banner-form-grid">
        <label>Eyebrow<input name="eyebrow" value={form.eyebrow} onChange={updateField} maxLength={80} required /></label>
        <label>Heading<input name="title" value={form.title} onChange={updateField} maxLength={100} required /></label>
        <label className="banner-field-wide">Description<textarea name="description" value={form.description} onChange={updateField} maxLength={300} rows={3} required /></label>
        <label>Button label<input name="cta" value={form.cta} onChange={updateField} maxLength={40} required /></label>
        <label>Button link<input name="href" value={form.href} onChange={updateField} placeholder="/fine-jewelry" required /></label>
        <label>Image position<select name="imagePosition" value={form.imagePosition} onChange={updateField}><option>right center</option><option>center center</option><option>left center</option><option>center top</option><option>center bottom</option></select></label>
        <label>Slide order<input type="number" name="order" min="1" max="99" value={form.order} onChange={updateField} required /></label>
        <label className="banner-active"><input type="checkbox" name="active" checked={form.active} onChange={updateField} /> Show on homepage</label>
      </div>
      <div className="banner-editor-actions">
        <button className="outline-button" type="submit" disabled={busy}><Save size={15} /> {busy ? "Saving…" : "Save banner"}</button>
        {editingId && <button className="text-button" type="button" onClick={cancelEdit}><X size={15} /> Cancel</button>}
      </div>
    </form>

    <div className="banner-list">
      <h4>Saved banners</h4>
      {loading ? <p className="empty-state">Loading banners…</p> : banners.length ? banners.map((banner) => <article className="banner-list-item" key={banner.id}>
        <img src={banner.image} alt="" />
        <div><strong>{banner.title}</strong><span>{banner.active ? "Visible on homepage" : "Hidden"} · Slide {banner.order}</span></div>
        <button type="button" aria-label={`Edit ${banner.title}`} onClick={() => editBanner(banner)}><Pencil size={16} /></button>
        <button type="button" aria-label={`Delete ${banner.title}`} onClick={() => deleteBanner(banner)}><Trash2 size={16} /></button>
      </article>) : <p className="empty-state">No saved banners yet. The homepage will show its default slides until you add one.</p>}
    </div>
    <p className="banner-manager-note"><Upload size={14} /> Images upload to the <code>homepage-banners</code> folder in Cloudinary.</p>
  </section>;
}
