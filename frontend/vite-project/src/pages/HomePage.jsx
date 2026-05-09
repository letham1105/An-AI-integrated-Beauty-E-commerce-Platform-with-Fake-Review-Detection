import { useEffect } from "react";
import { Link } from "react-router-dom";
import CategoryItem from "../components/CategoryItem";
import { useProductStore } from "../stores/useProductStore";
import FeaturedProducts from "../components/FeaturedProducts";

import bannerImage from "../LYN Beauty.png";

const categories = [
  { href: "/skincare",  name: "Skincare",     imageUrl: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80" },
  { href: "/makeup",    name: "Makeup",        imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&auto=format&fit=crop&q=80" },
  { href: "/perfume",   name: "Fragrance",     imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&auto=format&fit=crop&q=80" },
  { href: "/lips",      name: "Lip Care",      imageUrl: "https://images.unsplash.com/photo-1586495777744-4e6232bf2243?w=800&auto=format&fit=crop&q=80" },
  { href: "/tools",     name: "Beauty Tools",  imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80" },
  { href: "/bodycare",  name: "Body Care",     imageUrl: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=80" },
  { href: "/haircare",  name: "Hair Care",     imageUrl: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&auto=format&fit=crop&q=80" },
];
const HomePage = () => {
  const { fetchFeaturedProducts, products, isLoading } = useProductStore();

  useEffect(() => {
    fetchFeaturedProducts();
  }, [fetchFeaturedProducts]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap');

        .hp-hero-btn-outline {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.7);
          background: transparent;
          padding: 16px 48px;
          text-decoration: none;
          display: inline-block;
          transition: background 0.35s, border-color 0.35s;
        }
        .hp-hero-btn-outline:hover { background: #d4af37; border-color: #d4af37; }

        .hp-section-label {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #d4af37;
          display: block;
          margin-bottom: 14px;
        }

        .hp-cat-card {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          display: block;
          text-decoration: none;
        }
        .hp-cat-card img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
          display: block;
        }
        .hp-cat-card:hover img { transform: scale(1.07); }
        .hp-cat-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.52) 0%, transparent 55%);
          transition: background 0.4s;
        }
        .hp-cat-card:hover .hp-cat-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.08) 60%);
        }
        .hp-cat-label {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 24px 20px 20px;
        }
        .hp-cat-name {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          font-weight: 400;
          color: #fff;
          display: block;
          margin-bottom: 6px;
          letter-spacing: 0.02em;
        }
        .hp-cat-cta {
          font-family: 'Inter', sans-serif;
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d4af37;
          opacity: 0;
          transform: translateY(4px);
          transition: opacity 0.3s, transform 0.3s;
          display: block;
        }
        .hp-cat-card:hover .hp-cat-cta { opacity: 1; transform: translateY(0); }

        .hp-strip { background: #111; padding: 15px 0; overflow: hidden; }
        .hp-strip-inner {
          display: flex;
          width: max-content;
          animation: hpMarquee 28s linear infinite;
        }
        @keyframes hpMarquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .hp-strip-item {
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          padding: 0 40px;
          white-space: nowrap;
        }
        .hp-strip-dot { color: #d4af37; padding: 0 4px; }

        .hp-value-card {
          text-align: center;
          padding: 48px 28px;
          border: 1px solid #f0ece4;
          background: #fff;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .hp-value-card:hover {
          border-color: #d4af37;
          box-shadow: 0 8px 40px rgba(212,175,55,0.08);
        }
        .hp-value-icon { width: 40px; height: 1px; background: #d4af37; margin: 0 auto 26px; }

        .hp-full-banner { position: relative; height: 60vh; overflow: hidden; }
        .hp-full-banner img { width: 100%; height: 100%; object-fit: cover; object-position: center 40%; }
        .hp-full-banner-overlay {
          position: absolute; inset: 0;
          background: rgba(0,0,0,0.38);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center; padding: 24px;
        }
        .hp-btn-solid {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #111;
          background: #d4af37;
          border: 1px solid #d4af37;
          padding: 14px 40px;
          text-decoration: none;
          display: inline-block;
          transition: background 0.3s;
          margin-top: 28px;
        }
        .hp-btn-solid:hover { background: #b8962e; border-color: #b8962e; }

        @keyframes hpPulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
      `}</style>

      <div style={{ background: "#fafaf8", minHeight: "100vh" }}>

        {/* ── HERO ── */}
        <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
		<img
			src={bannerImage}
			alt="hero"
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				objectFit: "cover",
				objectPosition: "center"
			}}
			/>
					<div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)" }} />

          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 24px" }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "22px", display: "block" }}>
              New Collection — 2024
            </span>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(48px, 8vw, 96px)", fontWeight: "400", color: "#fff", lineHeight: "1.08", margin: "0 0 22px", letterSpacing: "-0.01em" }}>
              Enhance Your<br />
              <em style={{ fontStyle: "italic", color: "#f5e9c8" }}>Natural Beauty</em>
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: "300", color: "rgba(255,255,255,0.7)", margin: "0 0 44px", letterSpacing: "0.04em", maxWidth: "380px", lineHeight: "1.8" }}>
              Premium skincare & cosmetics for every skin type
            </p>
            <Link to="/category/skincare" className="hp-hero-btn-outline">
              Discover Now
            </Link>
          </div>

          {/* Scroll hint */}
          <div style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)" }}>
            <div style={{ width: "1px", height: "48px", background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 100%)", animation: "hpPulse 2s ease-in-out infinite" }} />
          </div>
        </div>

        {/* ── MARQUEE ── */}
        <div className="hp-strip">
          <div className="hp-strip-inner">
            {[...Array(2)].map((_, rep) =>
              ["Free Shipping Over $50", "Cruelty-Free & Vegan", "Dermatologist Tested", "Premium Ingredients", "New Arrivals Weekly"].map((t, i) => (
                <span className="hp-strip-item" key={`${rep}-${i}`}>
                  {t} <span className="hp-strip-dot">✦</span>
                </span>
              ))
            )}
          </div>
        </div>

        {/* ── CATEGORIES ── */}
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "120px 40px" }}>
          <div style={{ marginBottom: "64px" }}>
            <span className="hp-section-label">Our Collections</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: "400", color: "#111", lineHeight: "1.2", maxWidth: "340px",  }}>
              Shop by Category
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", fontFamily: "'Playfair Display', serif" }}>
              {categories.map((category) => (
                <CategoryItem key={category.name} category={category} />
              ))}
            </div>
          </div>
        </div>

        {/* ── FEATURED PRODUCTS ── */}
        {!isLoading && products.length > 0 && (
          <div style={{ background: "#fff", padding: "100px 0" }}>
            <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
              <div style={{ marginBottom: "64px" }}>
              </div>
              <FeaturedProducts featuredProducts={products} />
            </div>
          </div>
        )}

        {/* ── EDITORIAL BANNER ── */}
        <div className="hp-full-banner">
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1800&auto=format&fit=crop&q=85" alt="editorial" />
          <div className="hp-full-banner-overlay">
            <span className="hp-section-label">Limited Edition</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 58px)", fontWeight: "400", color: "#fff", lineHeight: "1.15", letterSpacing: "0.01em", maxWidth: "600px" }}>
              The Gold Collection
            </h2>
            <Link to="/category/skincare" className="hp-btn-solid">
              Explore Now
            </Link>
          </div>
        </div>

        {/* ── BRAND VALUES ── */}
        <div style={{ background: "#fafaf8", padding: "100px 40px" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "72px" }}>
              <span className="hp-section-label">Our Promise</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3vw, 44px)", fontWeight: "400", color: "#111", lineHeight: "1.2" }}>
                Beauty You Can Trust
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px" }}>
              {[
                { title: "Clean Beauty",    desc: "Free from harmful chemicals. Dermatologically tested for sensitive skin." },
                { title: "Cruelty Free",    desc: "Certified vegan and cruelty-free. We never test on animals." },
                { title: "Premium Quality", desc: "Finest ingredients sourced globally for flawless, lasting results." },
                { title: "Sustainable",     desc: "Eco-conscious packaging. Committed to a greener future." },
              ].map(({ title, desc }) => (
                <div key={title} className="hp-value-card">
                  <div className="hp-value-icon" />
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "25px", fontWeight: "400", color: "#111", marginBottom: "14px", letterSpacing: "0.02em" }}>
                    {title}
                  </h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "#777", lineHeight: "1.75", fontWeight: "300", margin: 0 }}>
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  );
};
export default HomePage;