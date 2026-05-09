import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlusCircle, Upload, Loader, Trash2, Plus, ChevronDown } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";

const categories = ["skincare", "makeup", "perfume", "lips", "tools", "bodycare", "haircare"];

const emptyVariant = () => ({ shade: "", size: "", price: "", stock: "" });

const CreateProductForm = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    category: "",
    image: "",
    images: [],
    variants: [],
    details: { benefits: [""], ingredients: "", howToUse: "" },
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");
  const [activeSection, setActiveSection] = useState("basic");
  const { createProduct, loading } = useProductStore();

  /* ── Handlers ── */
  const set = (field, val) => setNewProduct((p) => ({ ...p, [field]: val }));

  const handleMainImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => set("image", reader.result);
    reader.readAsDataURL(file);
  };

  const handleGalleryImages = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        setNewProduct((p) => ({ ...p, images: [...p.images, reader.result] }));
      reader.readAsDataURL(file);
    });
  };

  const removeGalleryImg = (i) =>
    setNewProduct((p) => ({ ...p, images: p.images.filter((_, idx) => idx !== i) }));

  /* Variants */
  const addVariant = () => setNewProduct((p) => ({ ...p, variants: [...p.variants, emptyVariant()] }));
  const removeVariant = (i) =>
    setNewProduct((p) => ({ ...p, variants: p.variants.filter((_, idx) => idx !== i) }));
  const updateVariant = (i, field, val) =>
    setNewProduct((p) => {
      const v = [...p.variants];
      v[i] = { ...v[i], [field]: val };
      return { ...p, variants: v };
    });

  /* Benefits */
  const updateBenefit = (i, val) =>
    setNewProduct((p) => {
      const b = [...p.details.benefits];
      b[i] = val;
      return { ...p, details: { ...p.details, benefits: b } };
    });
  const addBenefit = () =>
    setNewProduct((p) => ({ ...p, details: { ...p.details, benefits: [...p.details.benefits, ""] } }));
  const removeBenefit = (i) =>
    setNewProduct((p) => ({
      ...p,
      details: { ...p.details, benefits: p.details.benefits.filter((_, idx) => idx !== i) },
    }));

  /* Tags */
  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!newProduct.tags.includes(tagInput.trim().toUpperCase()))
        setNewProduct((p) => ({ ...p, tags: [...p.tags, tagInput.trim().toUpperCase()] }));
      setTagInput("");
    }
  };
  const removeTag = (t) => setNewProduct((p) => ({ ...p, tags: p.tags.filter((x) => x !== t) }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...newProduct,
    
      price: parseFloat(newProduct.price) || 0,
    
      details: {
        benefits: newProduct.details.benefits.filter((b) => b.trim() !== ""),
        ingredients: newProduct.details.ingredients,
        howToUse: newProduct.details.howToUse,
      },
    
      variants: newProduct.variants.map((v) => ({
        attributes: {
          shade: v.shade || "",
          size: v.size || "",
        },
        price: parseFloat(v.price) || 0,
        stock: parseInt(v.stock) || 0,
      })),
    };
    try {
      await createProduct(payload);
      setNewProduct({
        name: "", brand: "", description: "", price: "", category: "",
        image: "", images: [], variants: [],
        details: { benefits: [""], ingredients: "", howToUse: "" }, tags: [],
      });
      setActiveSection("basic");
    } catch { console.log("error creating product"); }
  };

  const sections = [
    { id: "basic", label: "Basic Info" },
    { id: "media", label: "Media" },
    { id: "variants", label: `Variants (${newProduct.variants.length})` },
    { id: "details", label: "Details" },
  ];

  return (
    <>
      <style>{STYLES}</style>
      <motion.div
        className="cpf-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        {/* ── Header ── */}
        <p className="cpf-eyebrow">New Product</p>
        <h2 className="cpf-title">Create Product</h2>
        <div className="cpf-hdivider" style={{ marginBottom: 28 }} />

        {/* ── Section Tabs ── */}
        <div className="cpf-tabs">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`cpf-tab ${activeSection === s.id ? "active" : ""}`}
              onClick={() => setActiveSection(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >

              {/* ══ BASIC INFO ══ */}
              {activeSection === "basic" && (
                <div className="cpf-section">
                  <div className="cpf-row-2">
                    <Field label="Product Name" required>
                      <input className="cpf-input" value={newProduct.name} placeholder="e.g. Velvet Lip Rouge"
                        onChange={(e) => set("name", e.target.value)} required />
                    </Field>
                    <Field label="Brand">
                      <input className="cpf-input" value={newProduct.brand} placeholder="e.g. Maison Lumière"
                        onChange={(e) => set("brand", e.target.value)} />
                    </Field>
                  </div>

                  <Field label="Description" required>
                    <textarea className="cpf-input" rows={3} value={newProduct.description}
                      placeholder="Describe the product..." required
                      onChange={(e) => set("description", e.target.value)} />
                  </Field>

                  <div className="cpf-row-2">
                    <Field label="Base Price (USD)" required>
                      <input className="cpf-input" type="number" step="0.01" min="0"
                        value={newProduct.price} placeholder="0.00" required
                        onChange={(e) => set("price", e.target.value)} />
                    </Field>
                    <Field label="Category" required>
                      <div className="cpf-select-wrap">
                        <select className="cpf-input cpf-select" value={newProduct.category} required
                          onChange={(e) => set("category", e.target.value)}>
                          <option value="">Select…</option>
                          {categories.map((c) => (
                            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                          ))}
                        </select>
                        <ChevronDown size={13} className="cpf-select-icon" />
                      </div>
                    </Field>
                  </div>

                  {/* Tags */}
                  <Field label="Tags (press Enter)">
                    <input className="cpf-input" value={tagInput} placeholder='e.g. NEW, POPULAR'
                      onChange={(e) => setTagInput(e.target.value)} onKeyDown={addTag} />
                    {newProduct.tags.length > 0 && (
                      <div className="cpf-tags-row">
                        {newProduct.tags.map((t) => (
                          <span key={t} className="cpf-tag">
                            {t}
                            <button type="button" onClick={() => removeTag(t)}>×</button>
                          </span>
                        ))}
                      </div>
                    )}
                  </Field>
                </div>
              )}

              {/* ══ MEDIA ══ */}
              {activeSection === "media" && (
                <div className="cpf-section">
                  {/* Main image */}
                  <Field label="Main Image" required>
                    <input type="file" id="main-img" className="sr-only" accept="image/*" onChange={handleMainImage} />
                    <label htmlFor="main-img" className="cpf-upload-btn">
                      <Upload size={14} /> Upload Main Image
                    </label>
                    {newProduct.image && (
                      <img src={newProduct.image} alt="main" className="cpf-preview-main" />
                    )}
                  </Field>

                  {/* Gallery */}
                  <Field label="Gallery Images">
                    <input type="file" id="gallery-img" className="sr-only" accept="image/*"
                      multiple onChange={handleGalleryImages} />
                    <label htmlFor="gallery-img" className="cpf-upload-btn">
                      <Upload size={14} /> Add Gallery Images
                    </label>
                    {newProduct.images.length > 0 && (
                      <div className="cpf-gallery-grid">
                        {newProduct.images.map((img, i) => (
                          <div key={i} className="cpf-gallery-item">
                            <img src={img} alt={`gallery-${i}`} />
                            <button type="button" className="cpf-gallery-remove"
                              onClick={() => removeGalleryImg(i)}>×</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </Field>
                </div>
              )}

              {/* ══ VARIANTS ══ */}
              {activeSection === "variants" && (
                <div className="cpf-section">
                  <p className="cpf-section-hint">
                    Add shades, sizes, or other variants. Leave empty if product has no variants.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {newProduct.variants.map((v, i) => (
                      <motion.div
                        key={i}
                        className="cpf-variant-card"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="cpf-variant-header">
                          <span className="cpf-variant-num">Variant {i + 1}</span>
                          <button type="button" className="cpf-variant-remove"
                            onClick={() => removeVariant(i)}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                        <div className="cpf-row-2">
                          <Field label="Shade">
                            <input className="cpf-input" value={v.shade} placeholder="e.g. Rose Nude"
                              onChange={(e) => updateVariant(i, "shade", e.target.value)} />
                          </Field>
                          <Field label="Size">
                            <input className="cpf-input" value={v.size} placeholder="e.g. 6ml"
                              onChange={(e) => updateVariant(i, "size", e.target.value)} />
                          </Field>
                        </div>
                        <div className="cpf-row-2">
                          <Field label="Price (USD)">
                            <input className="cpf-input" type="number" step="0.01" min="0"
                              value={v.price} placeholder="0.00"
                              onChange={(e) => updateVariant(i, "price", e.target.value)} />
                          </Field>
                          <Field label="Stock">
                            <input className="cpf-input" type="number" min="0"
                              value={v.stock} placeholder="0"
                              onChange={(e) => updateVariant(i, "stock", e.target.value)} />
                          </Field>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <button type="button" className="cpf-add-variant" onClick={addVariant}>
                    <Plus size={14} /> Add Variant
                  </button>
                </div>
              )}

              {/* ══ DETAILS ══ */}
              {activeSection === "details" && (
                <div className="cpf-section">
                  <Field label="Benefits">
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {newProduct.details.benefits.map((b, i) => (
                        <div key={i} style={{ display: "flex", gap: 8 }}>
                          <input className="cpf-input" value={b} placeholder={`Benefit ${i + 1}`}
                            onChange={(e) => updateBenefit(i, e.target.value)} />
                          {newProduct.details.benefits.length > 1 && (
                            <button type="button" className="cpf-icon-btn" onClick={() => removeBenefit(i)}>
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      ))}
                      <button type="button" className="cpf-add-variant" onClick={addBenefit}>
                        <Plus size={13} /> Add Benefit
                      </button>
                    </div>
                  </Field>

                  <Field label="Key Ingredients">
                    <textarea className="cpf-input" rows={3}
                      value={newProduct.details.ingredients}
                      placeholder="e.g. Hyaluronic Acid, Vitamin C..."
                      onChange={(e) => setNewProduct((p) => ({
                        ...p, details: { ...p.details, ingredients: e.target.value }
                      }))} />
                  </Field>

                  <Field label="How to Use">
                    <textarea className="cpf-input" rows={3}
                      value={newProduct.details.howToUse}
                      placeholder="Application instructions..."
                      onChange={(e) => setNewProduct((p) => ({
                        ...p, details: { ...p.details, howToUse: e.target.value }
                      }))} />
                  </Field>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* ── Footer nav + submit ── */}
          <div className="cpf-hdivider" style={{ margin: "28px 0 24px" }} />
          <div className="cpf-footer">
            <div style={{ display: "flex", gap: 8 }}>
              {sections.map((s, i) => {
                const idx = sections.findIndex((x) => x.id === activeSection);
                if (i === idx - 1)
                  return (
                    <button key={s.id} type="button" className="cpf-nav-btn"
                      onClick={() => setActiveSection(s.id)}>
                      ← {s.label}
                    </button>
                  );
                if (i === idx + 1 && i < sections.length)
                  return (
                    <button key={s.id} type="button" className="cpf-nav-btn"
                      onClick={() => setActiveSection(s.id)}>
                      {s.label} →
                    </button>
                  );
                return null;
              })}
            </div>
            <button type="submit" className="cpf-submit" disabled={loading}>
              {loading ? (
                <><Loader size={15} className="animate-spin" /> Creating…</>
              ) : (
                <><PlusCircle size={15} /> Create Product</>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </>
  );
};

/* ── Reusable Field wrapper ── */
const Field = ({ label, children, required }) => (
  <div className="cpf-field">
    <label className="cpf-field-label">
      {label}{required && <span style={{ color: "#d4af37", marginLeft: 3 }}>*</span>}
    </label>
    {children}
  </div>
);

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');

  .cpf-wrap {
    font-family: 'Inter', sans-serif;
    background: #fff;
    border: 1px solid #f0ece4;
    border-radius: 2px;
    padding: 40px 40px 44px;
    max-width: 620px;
    margin: 0 auto 40px;
    box-shadow: 0 4px 32px rgba(0,0,0,0.04);
  }
  @media (max-width: 640px) {
    .cpf-wrap { padding: 28px 20px 32px; }
  }

  .cpf-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #d4af37;
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }
  .cpf-eyebrow::before, .cpf-eyebrow::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #d4af37;
    opacity: 0.3;
  }

  .cpf-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.65rem;
    font-weight: 500;
    color: #1a1a1a;
    letter-spacing: -0.01em;
    text-align: center;
    margin: 0 0 4px;
  }

  .cpf-hdivider {
    height: 1px;
    background: linear-gradient(to right, transparent, #e8e2d9, transparent);
  }

  /* Tabs */
  .cpf-tabs {
    display: flex;
    gap: 0;
    border: 1px solid #ede8df;
    border-radius: 1px;
    overflow: hidden;
    margin-bottom: 28px;
  }
  .cpf-tab {
    flex: 1;
    font-family: 'Inter', sans-serif;
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 9px 6px;
    background: #fafaf8;
    color: #aaa;
    border: none;
    border-right: 1px solid #ede8df;
    cursor: pointer;
    transition: background 0.2s, color 0.2s;
    white-space: nowrap;
  }
  .cpf-tab:last-child { border-right: none; }
  .cpf-tab.active {
    background: #111;
    color: #fff;
  }
  .cpf-tab:not(.active):hover { color: #d4af37; background: #fffdf5; }

  /* Section */
  .cpf-section { display: flex; flex-direction: column; gap: 18px; }
  .cpf-section-hint {
    font-size: 0.8rem;
    color: #aaa;
    margin: 0;
    line-height: 1.5;
  }

  /* Field */
  .cpf-field { display: flex; flex-direction: column; gap: 6px; }
  .cpf-field-label {
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #999;
  }

  .cpf-row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  @media (max-width: 480px) { .cpf-row-2 { grid-template-columns: 1fr; } }

  /* Input */
  .cpf-input {
    font-family: 'Inter', sans-serif;
    font-size: 0.88rem;
    color: #1a1a1a;
    background: #fafaf8;
    border: 1px solid #ede8df;
    border-radius: 1px;
    padding: 10px 13px;
    width: 100%;
    box-sizing: border-box;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    resize: vertical;
  }
  .cpf-input:focus {
    border-color: #d4af37;
    box-shadow: 0 0 0 3px rgba(212,175,55,0.09);
    background: #fff;
  }
  .cpf-input::placeholder { color: #ccc; }

  /* Select */
  .cpf-select-wrap { position: relative; }
  .cpf-select { appearance: none; cursor: pointer; }
  .cpf-select-icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #aaa;
    pointer-events: none;
  }

  /* Upload */
  .cpf-upload-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: 'Inter', sans-serif;
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 9px 18px;
    background: #fff;
    border: 1px solid #e8e2d9;
    border-radius: 1px;
    color: #666;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }
  .cpf-upload-btn:hover { border-color: #d4af37; color: #d4af37; }

  .cpf-preview-main {
    width: 100%;
    aspect-ratio: 4/5;
    object-fit: cover;
    border: 1px solid #f0ece4;
    border-radius: 1px;
    margin-top: 10px;
  }

  /* Gallery grid */
  .cpf-gallery-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-top: 10px;
  }
  .cpf-gallery-item {
    position: relative;
    aspect-ratio: 1;
    border: 1px solid #f0ece4;
    border-radius: 1px;
    overflow: hidden;
  }
  .cpf-gallery-item img { width: 100%; height: 100%; object-fit: cover; }
  .cpf-gallery-remove {
    position: absolute;
    top: 4px; right: 4px;
    width: 18px; height: 18px;
    background: rgba(0,0,0,0.55);
    color: #fff;
    border: none;
    border-radius: 50%;
    font-size: 12px;
    line-height: 1;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Tags */
  .cpf-tags-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .cpf-tag {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.65rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    padding: 4px 10px;
    background: #fffbee;
    border: 1px solid #e8d98a;
    color: #b8920a;
    border-radius: 1px;
  }
  .cpf-tag button {
    background: none;
    border: none;
    color: #b8920a;
    cursor: pointer;
    font-size: 14px;
    line-height: 1;
    padding: 0;
  }

  /* Variant card */
  .cpf-variant-card {
    background: #fafaf8;
    border: 1px solid #ede8df;
    border-radius: 1px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .cpf-variant-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .cpf-variant-num {
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #d4af37;
  }
  .cpf-variant-remove {
    background: none;
    border: 1px solid #ede8df;
    border-radius: 1px;
    color: #bbb;
    cursor: pointer;
    display: flex;
    align-items: center;
    padding: 5px;
    transition: border-color 0.2s, color 0.2s;
  }
  .cpf-variant-remove:hover { border-color: #e88; color: #c44; }

  /* Add variant */
  .cpf-add-variant {
    display: flex;
    align-items: center;
    gap: 7px;
    font-family: 'Inter', sans-serif;
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #d4af37;
    background: none;
    border: 1px dashed #e0d5b5;
    border-radius: 1px;
    padding: 10px;
    width: 100%;
    cursor: pointer;
    justify-content: center;
    transition: background 0.2s, border-color 0.2s;
  }
  .cpf-add-variant:hover { background: #fffdf5; border-color: #d4af37; }

  .cpf-icon-btn {
    flex-shrink: 0;
    background: none;
    border: 1px solid #ede8df;
    border-radius: 1px;
    color: #ccc;
    cursor: pointer;
    padding: 8px;
    display: flex;
    align-items: center;
    transition: color 0.2s, border-color 0.2s;
  }
  .cpf-icon-btn:hover { color: #c44; border-color: #e88; }

  /* Footer */
  .cpf-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }

  .cpf-nav-btn {
    font-family: 'Inter', sans-serif;
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #999;
    background: none;
    border: 1px solid #e8e2d9;
    border-radius: 1px;
    padding: 9px 16px;
    cursor: pointer;
    transition: color 0.2s, border-color 0.2s;
  }
  .cpf-nav-btn:hover { color: #d4af37; border-color: #d4af37; }

  .cpf-submit {
    font-family: 'Inter', sans-serif;
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding: 12px 28px;
    background: #111;
    color: #fff;
    border: none;
    border-radius: 1px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: background 0.25s;
    white-space: nowrap;
  }
  .cpf-submit:hover:not(:disabled) { background: #d4af37; }
  .cpf-submit:disabled { opacity: 0.45; cursor: not-allowed; }
`;

export default CreateProductForm;
