import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, ArrowLeft, Tag, Star, Heart, Share2, ChevronDown, ChevronUp, Check } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";
import { useCartStore } from "../stores/useCartStore";
import { useUserStore } from "../stores/useUserStore";
import Reviews from "../components/Review";
import PeopleAlsoBought from "../components/PeopleAlsoBought";
import FraudChecker from "../components/FraudChecker";
import toast from "react-hot-toast";

const ProductDetailPage = () => {
  const { productId } = useParams();
  const { products, fetchAllProducts, loading } = useProductStore();
  const { addToCart } = useCartStore();
  const { user } = useUserStore();

  const [product, setProduct] = useState(null);
  const [selectedImg, setSelectedImg] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedShade, setSelectedShade] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [openSection, setOpenSection] = useState("description");
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    if (products.length === 0) fetchAllProducts();
    else setProduct(products.find((p) => p._id === productId) || null);
  }, [products, productId, fetchAllProducts]);

  /* Auto-select first variant */
  useEffect(() => {
    if (!product) return;
    if (product.variants?.length > 0) {
      const first = product.variants[0];
      setSelectedVariant(first);
      setSelectedShade(first.attributes?.shade || null);
      setSelectedSize(first.attributes?.size || null);
    }
  }, [product]);

  /* Sync variant when shade/size changes */
  useEffect(() => {
    if (!product?.variants?.length) return;
    const match = product.variants.find(
      (v) =>
        (!selectedShade || v.attributes?.shade === selectedShade) &&
        (!selectedSize  || v.attributes?.size  === selectedSize)
    );
    if (match) setSelectedVariant(match);
  }, [selectedShade, selectedSize, product]);

  if (!product && loading) return <LoadingScreen />;
  if (!product) return <NotFoundScreen />;

  /* ── Derived values ── */
  const hasVariants = product.variants?.length > 0;
  const displayPrice = selectedVariant?.price ?? product.price;
  const discountedPrice = product.discount?.percentage
    ? displayPrice * (1 - product.discount.percentage / 100)
    : null;

  const allImages = [
    product.image,
    ...(product.images || []),
    ...(selectedVariant?.images || []),
  ].filter(Boolean);

  const shades = [...new Set(
    (product.variants || []).map((v) => v.attributes?.shade).filter(Boolean)
  )];
  const sizes = [...new Set(
    (product.variants || []).map((v) => v.attributes?.size).filter(Boolean)
  )];

  const currentStock = selectedVariant?.stock ?? product.stock ?? null;
  const isLowStock = currentStock !== null && currentStock <= 5 && currentStock > 0;
  const isOutOfStock = currentStock !== null && currentStock === 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (!user) { toast.error("Please login to add products to cart", { id: "login" }); return; }
    if (isOutOfStock) { toast.error("This product is out of stock"); return; }
    addToCart({
      ...product,
      selectedVariant: selectedVariant?._id || null,
      selectedAttributes: { shade: selectedShade, size: selectedSize },
      price: discountedPrice ?? displayPrice,
    });
    toast.success("Added to cart!");
  };

  const toggleSection = (id) => setOpenSection((prev) => prev === id ? null : id);

  return (
    <>
      <style>{FONTS + STYLES}</style>

      <div className="pdp-page">
        <div className="pdp-container">

          {/* ── Breadcrumb ── */}
          <motion.div className="pdp-breadcrumb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <button className="pdp-back" onClick={() => window.history.back()}>
              <ArrowLeft size={14} /> Back
            </button>
            <span className="pdp-sep-dot">·</span>
            <span className="pdp-bc-cat">{product.category}</span>
            {product.brand && <><span className="pdp-sep-dot">·</span><span className="pdp-bc-cat">{product.brand}</span></>}
          </motion.div>

          {/* ── Main Grid ── */}
          <motion.div className="pdp-grid" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }}>

            {/* ══ LEFT: Gallery ══ */}
            <div className="pdp-gallery-col">
              {/* Main image */}
              <div className="pdp-main-img-wrap">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={allImages[selectedImg]}
                    src={allImages[selectedImg]}
                    alt={product.name}
                    className={`pdp-main-img ${imgLoaded ? "loaded" : ""}`}
                    onLoad={() => setImgLoaded(true)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>

                {/* Badges */}
                <div className="pdp-badges">
                  {product.isFeatured && <span className="pdp-badge gold">Featured</span>}
                  {product.discount?.percentage && (
                    <span className="pdp-badge red">−{product.discount.percentage}%</span>
                  )}
                  {product.tags?.map((tag) => (
                    <span key={tag} className="pdp-badge outline">{tag}</span>
                  ))}
                </div>

                {/* Wishlist */}
                <button className={`pdp-wishlist ${wishlisted ? "active" : ""}`} onClick={() => setWishlisted((w) => !w)}>
                  <Heart size={16} fill={wishlisted ? "#d4af37" : "none"} />
                </button>
              </div>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <div className="pdp-thumbs">
                  {allImages.map((img, i) => (
                    <button
                      key={i}
                      className={`pdp-thumb ${selectedImg === i ? "active" : ""}`}
                      onClick={() => { setSelectedImg(i); setImgLoaded(false); }}
                    >
                      <img src={img} alt={`view-${i}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ══ RIGHT: Info ══ */}
            <div className="pdp-info-col">

              {/* Brand + category */}
              <div className="pdp-eyebrow">
                <span className="pdp-dline" />
                {product.brand || product.category}
                <span className="pdp-dline" />
              </div>

              {/* Title */}
              <h1 className="pdp-title">{product.name}</h1>

              {/* Rating */}
              {product.rating?.count > 0 && (
                <div className="pdp-rating-row">
                  <div className="pdp-stars">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} size={13}
                        fill={s <= Math.round(product.rating.average) ? "#d4af37" : "none"}
                        stroke={s <= Math.round(product.rating.average) ? "#d4af37" : "#ccc"}
                      />
                    ))}
                  </div>
                  <span className="pdp-rating-avg">{product.rating.average.toFixed(1)}</span>
                  <span className="pdp-rating-count">({product.rating.count} reviews)</span>
                </div>
              )}
              

              {/* Price */}
              <div className="pdp-price-block">
                {discountedPrice ? (
                  <>
                    <span className="pdp-price">${discountedPrice.toFixed(2)}</span>
                    <span className="pdp-price-original">${displayPrice.toFixed(2)}</span>
                    <span className="pdp-price-save">Save {product.discount.percentage}%</span>
                  </>
                ) : (
                  <span className="pdp-price">${Number(displayPrice).toFixed(2)}</span>
                )}
              </div>

              <div className="pdp-divider" />

              {/* ── Shade selector ── */}
              {shades.length > 0 && (
                <div className="pdp-selector-block">
                  <div className="pdp-selector-label">
                    Shade
                    {selectedShade && <span className="pdp-selector-val">{selectedShade}</span>}
                  </div>
                  <div className="pdp-shade-grid">
                    {shades.map((shade) => (
                      <button
                        key={shade}
                        className={`pdp-shade-btn ${selectedShade === shade ? "active" : ""}`}
                        onClick={() => setSelectedShade(shade)}
                      >
                        {selectedShade === shade && <Check size={10} />}
                        {shade}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Size selector ── */}
              {sizes.length > 0 && (
                <div className="pdp-selector-block">
                  <div className="pdp-selector-label">
                    Size
                    {selectedSize && <span className="pdp-selector-val">{selectedSize}</span>}
                  </div>
                  <div className="pdp-size-row">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        className={`pdp-size-btn ${selectedSize === size ? "active" : ""}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Stock status ── */}
              {currentStock !== null && (
                <div className={`pdp-stock ${isOutOfStock ? "out" : isLowStock ? "low" : "in"}`}>
                  <span className="pdp-stock-dot" />
                  {isOutOfStock ? "Out of Stock" : isLowStock ? `Only ${currentStock} left` : "In Stock"}
                </div>
              )}

              {/* ── CTA ── */}
              <div className="pdp-actions">
                <button className="pdp-btn-primary" onClick={handleAddToCart} disabled={isOutOfStock}>
                  <ShoppingCart size={16} />
                  {isOutOfStock ? "Out of Stock" : "Add to Cart"}
                </button>
                <button className="pdp-btn-icon" onClick={() => setWishlisted((w) => !w)} title="Wishlist">
                  <Heart size={16} fill={wishlisted ? "#d4af37" : "none"} stroke={wishlisted ? "#d4af37" : "currentColor"} />
                </button>
                <button className="pdp-btn-icon" title="Share">
                  <Share2 size={15} />
                </button>
              </div>

              <div className="pdp-divider" />

              {/* ── Accordion sections ── */}
              <div className="pdp-accordion">
                <AccordionItem id="description" label="Description" open={openSection} toggle={toggleSection}>
                  <p className="pdp-acc-text">{product.description}</p>
                </AccordionItem>

                {product.details?.benefits?.filter(Boolean).length > 0 && (
                  <AccordionItem id="benefits" label="Benefits" open={openSection} toggle={toggleSection}>
                    <ul className="pdp-benefits-list">
                      {product.details.benefits.filter(Boolean).map((b, i) => (
                        <li key={i}><span className="pdp-benefit-dot" />{b}</li>
                      ))}
                    </ul>
                  </AccordionItem>
                )}

                {product.details?.ingredients && (
                  <AccordionItem id="ingredients" label="Key Ingredients" open={openSection} toggle={toggleSection}>
                    <p className="pdp-acc-text">{product.details.ingredients}</p>
                  </AccordionItem>
                )}

                {product.details?.howToUse && (
                  <AccordionItem id="howtouse" label="How to Use" open={openSection} toggle={toggleSection}>
                    <p className="pdp-acc-text">{product.details.howToUse}</p>
                  </AccordionItem>
                )}

                <AccordionItem id="details" label="Product Details" open={openSection} toggle={toggleSection}>
                  <div className="pdp-detail-table">
                    {product.category && <DetailRow icon={<Tag size={12}/>} label="Category" val={product.category} />}
                    {product.brand    && <DetailRow label="Brand" val={product.brand} />}
                    {product.sku      && <DetailRow label="SKU" val={product.sku} />}
                    {currentStock !== null && <DetailRow label="Stock" val={currentStock} />}
                    {hasVariants && <DetailRow label="Variants" val={product.variants.length} />}
                    {product.popularity?.views > 0 && <DetailRow label="Views" val={product.popularity.views.toLocaleString()} />}
                  </div>
                </AccordionItem>
              </div>

            </div>
          </motion.div>

          {/* ── Reviews ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <Reviews productId={productId} />
          </motion.div>
          <div>
                <FraudChecker productId={productId} productName={product.name} />
          </div>

          {/* ── People Also Bought ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.45 }}>
            <PeopleAlsoBought />
          </motion.div>

        </div>
      </div>
    </>
  );
};

/* ── Sub-components ── */
const AccordionItem = ({ id, label, open, toggle, children }) => (
  <div className={`pdp-acc-item ${open === id ? "open" : ""}`}>
    <button className="pdp-acc-trigger" onClick={() => toggle(id)}>
      <span>{label}</span>
      {open === id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
    </button>
    <AnimatePresence>
      {open === id && (
        <motion.div
          className="pdp-acc-body"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{ overflow: "hidden" }}
        >
          <div style={{ padding: "14px 0 18px" }}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const DetailRow = ({ icon, label, val }) => (
  <div className="pdp-detail-row">
    <span className="pdp-detail-key">{icon}{label}</span>
    <span className="pdp-detail-val">{val}</span>
  </div>
);

const LoadingScreen = () => (
  <>
    <style>{FONTS}</style>
    <div style={{ minHeight: "100vh", background: "#fafaf8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{ width: 36, height: 36, border: "2px solid #f0ece4", borderTop: "2px solid #d4af37", borderRadius: "50%", animation: "spin 0.85s linear infinite" }} />
      <p style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.72rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#bbb" }}>Loading</p>
    </div>
  </>
);

const NotFoundScreen = () => (
  <>
    <style>{FONTS}</style>
    <div style={{ minHeight: "100vh", background: "#fafaf8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
      <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.6rem", color: "#1a1a1a" }}>Product not found</p>
      <button onClick={() => window.history.back()} style={{ fontFamily: "'Inter',sans-serif", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", padding: "11px 24px", background: "none", border: "1px solid #e8e2d9", color: "#888", cursor: "pointer", borderRadius: 1 }}>
        ← Go Back
      </button>
    </div>
  </>
);

/* ── Fonts ── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');`;

/* ── Styles ── */
const STYLES = `
  .pdp-page { min-height:100vh; background:#fafaf8; font-family:'Inter',sans-serif; }
  .pdp-container { max-width:1200px; margin:0 auto; padding:40px 32px 100px; }
  @media(max-width:768px){ .pdp-container{ padding:24px 16px 80px; } }

  /* Breadcrumb */
  .pdp-breadcrumb { display:flex; align-items:center; gap:10px; margin-bottom:36px; flex-wrap:wrap; }
  .pdp-back { font-size:0.7rem; font-weight:500; letter-spacing:0.1em; text-transform:uppercase; color:#999; background:none; border:none; cursor:pointer; display:flex; align-items:center; gap:6px; padding:0; transition:color 0.2s; }
  .pdp-back:hover { color:#d4af37; }
  .pdp-sep-dot { color:#ddd; }
  .pdp-bc-cat { font-size:0.7rem; letter-spacing:0.1em; text-transform:uppercase; color:#bbb; }

  /* Grid */
  .pdp-grid { display:grid; grid-template-columns:1fr 1fr; gap:72px; align-items:start; margin-bottom:80px; }
  @media(max-width:900px){ .pdp-grid{ grid-template-columns:1fr; gap:40px; } }

  /* Gallery */
  .pdp-gallery-col { position:sticky; top:24px; display:flex; flex-direction:column; gap:12px; }
  @media(max-width:900px){ .pdp-gallery-col{ position:static; } }

  .pdp-main-img-wrap {
    position:relative;
    background:#f5f2ed;
    border:1px solid #f0ece4;
    border-radius:2px;
    overflow:hidden;
    aspect-ratio:4/5;
  }
  .pdp-main-img {
    width:100%; height:100%; object-fit:cover;
    opacity:0; transition:opacity 0.4s ease, transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94);
    transform:scale(1.04);
  }
  .pdp-main-img.loaded { opacity:1; transform:scale(1); }
  .pdp-main-img-wrap:hover .pdp-main-img { transform:scale(1.05); }

  /* Badges */
  .pdp-badges { position:absolute; top:14px; left:14px; display:flex; flex-direction:column; gap:6px; }
  .pdp-badge { font-size:0.6rem; font-weight:600; letter-spacing:0.14em; text-transform:uppercase; padding:4px 10px; border-radius:1px; }
  .pdp-badge.gold { background:#d4af37; color:#fff; }
  .pdp-badge.red  { background:#c0392b; color:#fff; }
  .pdp-badge.outline { background:rgba(255,255,255,0.9); color:#555; border:1px solid #ddd; }

  /* Wishlist btn on image */
  .pdp-wishlist {
    position:absolute; top:14px; right:14px;
    width:34px; height:34px; border-radius:50%;
    background:rgba(255,255,255,0.9);
    border:1px solid #eee;
    display:flex; align-items:center; justify-content:center;
    cursor:pointer; transition:border-color 0.2s, box-shadow 0.2s;
  }
  .pdp-wishlist:hover, .pdp-wishlist.active { border-color:#d4af37; box-shadow:0 2px 10px rgba(212,175,55,0.2); }

  /* Thumbnails */
  .pdp-thumbs { display:flex; gap:8px; flex-wrap:wrap; }
  .pdp-thumb {
    width:62px; height:62px; border-radius:1px; overflow:hidden;
    border:1px solid #ede8df; background:#f5f2ed;
    cursor:pointer; padding:0;
    transition:border-color 0.2s, box-shadow 0.2s;
    flex-shrink:0;
  }
  .pdp-thumb img { width:100%; height:100%; object-fit:cover; }
  .pdp-thumb.active { border-color:#d4af37; box-shadow:0 0 0 2px rgba(212,175,55,0.25); }
  .pdp-thumb:not(.active):hover { border-color:#ccc; }

  /* Info column */
  .pdp-info-col { display:flex; flex-direction:column; padding-top:4px; }

  .pdp-eyebrow {
    font-size:10px; font-weight:500; letter-spacing:0.22em; text-transform:uppercase;
    color:#d4af37; display:flex; align-items:center; gap:10px; margin-bottom:14px;
  }
  .pdp-dline { display:inline-block; width:24px; height:1px; background:#d4af37; opacity:0.4; flex-shrink:0; }

  .pdp-title { font-family:'Playfair Display',serif; font-size:clamp(1.65rem,3vw,2.3rem); font-weight:500; color:#1a1a1a; letter-spacing:-0.01em; line-height:1.18; margin:0 0 16px; }

  /* Rating */
  .pdp-rating-row { display:flex; align-items:center; gap:8px; margin-bottom:18px; }
  .pdp-stars { display:flex; gap:2px; }
  .pdp-rating-avg { font-size:0.82rem; font-weight:600; color:#1a1a1a; }
  .pdp-rating-count { font-size:0.78rem; color:#aaa; }

  /* Price */
  .pdp-price-block { display:flex; align-items:baseline; gap:12px; margin-bottom:22px; flex-wrap:wrap; }
  .pdp-price { font-family:'Playfair Display',serif; font-size:1.75rem; font-weight:400; color:#1a1a1a; letter-spacing:-0.01em; }
  .pdp-price-original { font-size:1rem; color:#bbb; text-decoration:line-through; }
  .pdp-price-save { font-size:0.68rem; font-weight:600; letter-spacing:0.1em; text-transform:uppercase; background:#fffbee; border:1px solid #e8d98a; color:#b8920a; padding:3px 9px; border-radius:1px; }

  .pdp-divider { height:1px; background:linear-gradient(to right,#e8e2d9,transparent); margin:20px 0; }

  /* Selectors */
  .pdp-selector-block { margin-bottom:18px; }
  .pdp-selector-label { font-size:0.68rem; font-weight:500; letter-spacing:0.12em; text-transform:uppercase; color:#aaa; margin-bottom:10px; display:flex; align-items:center; gap:8px; }
  .pdp-selector-val { color:#1a1a1a; font-weight:500; }

  .pdp-shade-grid { display:flex; flex-wrap:wrap; gap:8px; }
  .pdp-shade-btn {
    font-family:'Inter',sans-serif; font-size:0.7rem; font-weight:500; letter-spacing:0.06em;
    padding:7px 14px; border-radius:1px;
    border:1px solid #e8e2d9; background:#fff; color:#666;
    cursor:pointer; transition:all 0.2s;
    display:flex; align-items:center; gap:5px;
  }
  .pdp-shade-btn:hover { border-color:#d4af37; color:#d4af37; }
  .pdp-shade-btn.active { background:#111; color:#fff; border-color:#111; }

  .pdp-size-row { display:flex; gap:8px; flex-wrap:wrap; }
  .pdp-size-btn {
    font-family:'Inter',sans-serif; font-size:0.72rem; font-weight:500;
    min-width:52px; padding:8px 14px; text-align:center;
    border:1px solid #e8e2d9; background:#fff; color:#666; border-radius:1px;
    cursor:pointer; transition:all 0.2s;
  }
  .pdp-size-btn:hover { border-color:#d4af37; color:#d4af37; }
  .pdp-size-btn.active { background:#111; color:#fff; border-color:#111; }

  /* Stock */
  .pdp-stock { display:flex; align-items:center; gap:7px; font-size:0.72rem; font-weight:500; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:20px; }
  .pdp-stock-dot { width:7px; height:7px; border-radius:50%; flex-shrink:0; }
  .pdp-stock.in   { color:#5a8a5a; } .pdp-stock.in   .pdp-stock-dot { background:#5a8a5a; }
  .pdp-stock.low  { color:#c07c2a; } .pdp-stock.low  .pdp-stock-dot { background:#c07c2a; }
  .pdp-stock.out  { color:#b94444; } .pdp-stock.out  .pdp-stock-dot { background:#b94444; }

  /* Actions */
  .pdp-actions { display:flex; gap:10px; margin-bottom:20px; }
  .pdp-btn-primary {
    font-family:'Inter',sans-serif; font-size:0.72rem; font-weight:500; letter-spacing:0.14em; text-transform:uppercase;
    flex:1; padding:15px; background:#111; color:#fff; border:none; border-radius:1px;
    cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px;
    transition:background 0.25s;
  }
  .pdp-btn-primary:hover:not(:disabled) { background:#d4af37; }
  .pdp-btn-primary:disabled { opacity:0.4; cursor:not-allowed; }

  .pdp-btn-icon {
    width:48px; height:48px; flex-shrink:0;
    border:1px solid #e8e2d9; background:#fff; color:#888; border-radius:1px;
    display:flex; align-items:center; justify-content:center;
    cursor:pointer; transition:border-color 0.2s, color 0.2s;
  }
  .pdp-btn-icon:hover { border-color:#d4af37; color:#d4af37; }

  /* Accordion */
  .pdp-accordion { display:flex; flex-direction:column; }
  .pdp-acc-item { border-bottom:1px solid #ede8df; }
  .pdp-acc-trigger {
    width:100%; display:flex; justify-content:space-between; align-items:center;
    padding:15px 0; background:none; border:none; cursor:pointer;
    font-family:'Inter',sans-serif; font-size:0.72rem; font-weight:500;
    letter-spacing:0.1em; text-transform:uppercase; color:#555;
    transition:color 0.2s;
  }
  .pdp-acc-trigger:hover { color:#d4af37; }
  .pdp-acc-item.open .pdp-acc-trigger { color:#1a1a1a; }
  .pdp-acc-text { font-size:0.88rem; color:#666; line-height:1.75; margin:0; }

  /* Benefits */
  .pdp-benefits-list { list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:8px; }
  .pdp-benefits-list li { display:flex; align-items:flex-start; gap:10px; font-size:0.88rem; color:#555; line-height:1.5; }
  .pdp-benefit-dot { width:5px; height:5px; border-radius:50%; background:#d4af37; flex-shrink:0; margin-top:7px; }

  /* Detail table */
  .pdp-detail-table { display:flex; flex-direction:column; gap:10px; }
  .pdp-detail-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f5f1eb; }
  .pdp-detail-row:last-child { border-bottom:none; }
  .pdp-detail-key { display:flex; align-items:center; gap:7px; font-size:0.7rem; font-weight:500; letter-spacing:0.1em; text-transform:uppercase; color:#aaa; }
  .pdp-detail-val { font-size:0.85rem; color:#444; text-transform:capitalize; }
`;
export default ProductDetailPage;