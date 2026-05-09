import { useRef, useEffect, useState } from "react";
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";

const FeaturedProducts = ({ featuredProducts }) => {
  const { addToCart } = useCartStore();
  const scrollRef = useRef(null);
  const autoScrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const getCardWidth = () => {
    if (!scrollRef.current) return 300;
    const card = scrollRef.current.querySelector(".product-card");
    return card ? card.offsetWidth + 28 : 300;
  };

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -getCardWidth() : getCardWidth(),
      behavior: "smooth",
    });
  };

  // Track active dot
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const cardW = getCardWidth();
      const idx = Math.round(el.scrollLeft / cardW);
      setActiveIndex(idx);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll loop
  useEffect(() => {
    const startAuto = () => {
      autoScrollRef.current = setInterval(() => {
        const el = scrollRef.current;
        if (!el || isPaused) return;
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= maxScroll - 4) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          el.scrollBy({ left: getCardWidth(), behavior: "smooth" });
        }
      }, 3000);
    };
    startAuto();
    return () => clearInterval(autoScrollRef.current);
  }, [isPaused]);

  const totalDots = featuredProducts?.length ?? 0;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500&display=swap');

        .featured-section {
          font-family: 'Inter', sans-serif;
          background-color: #fafaf8;
          padding: 80px 0 96px;
        }

        /* ── Header (giữ nguyên style cũ) ── */
        .featured-label {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d4af37;
          margin-bottom: 14px;
          display: block;
        }
        .featured-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 4vw, 3rem);
          font-weight: 500;
          color: #1a1a1a;
          letter-spacing: -0.01em;
          line-height: 1.15;
          margin: 0 0 48px;
        }
        .featured-title em { font-style: italic; color: #d4af37; }
        .section-header { text-align: center; max-width: 520px; margin: 0 auto; }
        .divider-line {
          display: inline-block;
          width: 40px; height: 1px;
          background: #d4af37;
          vertical-align: middle;
          margin: 0 12px;
          opacity: 0.6;
        }

        /* ── Scroll track ── */
        .scroll-track {
          display: flex;
          gap: 28px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          cursor: grab;
        }
        .scroll-track:active { cursor: grabbing; }
        .scroll-track::-webkit-scrollbar { display: none; }

        /* Card: 4 per view desktop */
        .product-card {
          flex: 0 0 calc((100% - 28px * 3) / 4);
          scroll-snap-align: start;
          background: #ffffff;
          border: 1px solid #f0ece4;
          border-radius: 2px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }
        @media (max-width: 1279px) {
          .product-card { flex: 0 0 calc((100% - 28px * 2) / 3); }
        }
        @media (max-width: 1023px) {
          .product-card { flex: 0 0 calc((100% - 20px) / 2); }
          .scroll-track  { gap: 20px; }
        }
        @media (max-width: 639px) {
          .product-card  { flex: 0 0 82%; }
          .scroll-track  { gap: 16px; }
          .featured-section { padding: 56px 0 72px; }
          .featured-title   { margin-bottom: 32px; }
        }

        .product-card:hover {
          transform: scale(1.025);
          box-shadow: 0 12px 40px rgba(212,175,55,0.12), 0 4px 16px rgba(0,0,0,0.06);
        }
        .product-card:hover .product-img { transform: scale(1.07); }

        .img-wrapper {
          overflow: hidden;
          aspect-ratio: 3 / 4;
          background: #f5f2ed;
        }
        .product-img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94);
          display: block;
        }
        .card-body {
          padding: 20px 20px 22px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }
        .product-name {
          font-family: 'Playfair Display', serif;
          font-size: 1.05rem;
          font-weight: 500;
          color: #1a1a1a;
          line-height: 1.3;
          margin: 0;
        }
        .product-price {
          font-family: 'Inter', sans-serif;
          font-size: 0.85rem;
          color: #777;
          margin: 2px 0 14px;
          letter-spacing: 0.01em;
        }
        .add-to-cart-btn {
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          background: #111;
          color: #fff;
          border: none;
          border-radius: 1px;
          padding: 12px 16px;
          width: 100%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background 0.28s ease;
          margin-top: auto;
        }
        .add-to-cart-btn:hover { background: #d4af37; }
        .add-to-cart-btn svg   { width: 15px; height: 15px; flex-shrink: 0; }

        /* ── Controls row ── */
        .controls-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 36px;
        }
        .nav-btn {
          width: 38px; height: 38px;
          border-radius: 50%;
          border: 1px solid #e8e2d9;
          background: #fff;
          color: #1a1a1a;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.25s, border-color 0.25s, color 0.25s;
          flex-shrink: 0;
        }
        .nav-btn:hover {
          background: #d4af37;
          border-color: #d4af37;
          color: #fff;
        }

        /* ── Dots ── */
        .dots {
          display: flex;
          gap: 7px;
          align-items: center;
        }
        .dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #ddd;
          transition: background 0.3s, transform 0.3s;
          cursor: pointer;
          border: none;
          padding: 0;
          flex-shrink: 0;
        }
        .dot.active {
          background: #d4af37;
          transform: scale(1.4);
        }
      `}</style>

      <section className="featured-section">
        <div className="container mx-auto px-6 xl:px-8">

          {/* Heading giữ nguyên căn giữa */}
          <div className="section-header mb-14">
            <span className="featured-label">
              <span className="divider-line" />
              Handpicked for You
              <span className="divider-line" />
            </span>
            <h2 className="featured-title">
              Featured <em>Products</em>
            </h2>
          </div>

          {/* Scroll track */}
          <div
            ref={scrollRef}
            className="scroll-track"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {featuredProducts?.map((product) => (
              <div key={product._id} className="product-card">
                <div className="img-wrapper">
                  <img src={product.image} alt={product.name} className="product-img" />
                </div>
                <div className="card-body">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <button onClick={() => addToCart(product)} className="add-to-cart-btn">
                    <ShoppingCart />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Prev · Dots · Next */}
          <div className="controls-row">
            <button className="nav-btn" onClick={() => scroll("left")} aria-label="Previous">
              <ChevronLeft size={16} />
            </button>

            <div className="dots">
              {Array.from({ length: totalDots }).map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === activeIndex ? "active" : ""}`}
                  onClick={() => {
                    scrollRef.current?.scrollTo({
                      left: getCardWidth() * i,
                      behavior: "smooth",
                    });
                  }}
                  aria-label={`Go to product ${i + 1}`}
                />
              ))}
            </div>

            <button className="nav-btn" onClick={() => scroll("right")} aria-label="Next">
              <ChevronRight size={16} />
            </button>
          </div>

        </div>
      </section>
    </>
  );
};

export default FeaturedProducts;