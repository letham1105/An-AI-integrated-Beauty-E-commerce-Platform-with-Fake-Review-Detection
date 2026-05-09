import { ShoppingCart, UserPlus, LogIn, LogOut, Lock, UserCircle, Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import { useState } from "react";

const Navbar = () => {
  const { user, logout } = useUserStore();
  const isAdmin = user?.role === "admin";
  const { cart } = useCartStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  console.log("User data:", user);

  return (
    <>
       <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap');

          .nav-link {
            font-family: 'Inter', sans-serif;
            font-size: 15px; /* ⬆️ từ 14 → 15 */
            font-weight: 400;
            letter-spacing: 0.12em; /* ⬇️ từ 0.16 → 0.12 (đỡ bị giãn quá) */
            text-transform: uppercase;
            color: #111;
            text-decoration: none;
            position: relative;
            transition: color 0.3s;
          }

          .nav-link::after {
            content: '';
            position: absolute;
            bottom: -3px;
            left: 0;
            width: 0;
            height: 1px;
            background: #d4af37;
            transition: width 0.3s ease;
          }

          .nav-link:hover::after { width: 100%; }
          .nav-link:hover { color: #d4af37; }

          .nav-icon {
            color: #111;
            transition: color 0.3s, transform 0.3s;
            cursor: pointer;
          }

          .nav-icon:hover {
            color: #d4af37;
            transform: scale(1.05); /* ✨ thêm nhẹ cho mượt */
          }

          .logo-text {
            font-family: 'Playfair Display', serif;
            font-size: 24px; /* ⬆️ từ 22 → 24 */
            font-weight: 400;
            letter-spacing: 0.06em; /* ⬇️ nhẹ */
            color: #111;
            text-decoration: none;
          }

          .logo-accent {
            color: #d4af37;
            font-style: italic;
          }

          .btn-nav-primary {
            font-family: 'Inter', sans-serif;
            font-size: 12px; /* ⬆️ từ 10 → 12 */
            letter-spacing: 0.12em; /* ⬇️ từ 0.18 → 0.12 */
            text-transform: uppercase;
            color: #fff;
            background: #111;
            border: 1px solid #111;
            padding: 10px 20px; /* ⬆️ cho cân */
            display: flex;
            align-items: center;
            gap: 6px;
            transition: all 0.3s;
            cursor: pointer;
          }

          .btn-nav-primary:hover {
            background: #d4af37;
            border-color: #d4af37;
            color: #fff;
          }

          .btn-nav-ghost {
            font-family: 'Inter', sans-serif;
            font-size: 12px; /* ⬆️ từ 10 → 12 */
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: #111;
            background: transparent;
            border: none;
            padding: 0;
            display: flex;
            align-items: center;
            gap: 6px;
            transition: color 0.3s;
            cursor: pointer;
            text-decoration: none;
          }

          .btn-nav-ghost:hover {
            color: #d4af37;
          }

          .mobile-menu {
            position: fixed;
            top: 0;
            right: 0;
            width: 280px;
            height: 100vh;
            background: #fff;
            z-index: 200;
            padding: 90px 40px 40px; /* ⬆️ spacing đẹp hơn */
            display: flex;
            flex-direction: column;
            gap: 28px;
            border-left: 1px solid #f0ece4;
            transform: translateX(100%);
            transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .mobile-menu.open { transform: translateX(0); }

          .mobile-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.3);
            z-index: 150;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.4s;
          }

          .mobile-overlay.open {
            opacity: 1;
            pointer-events: all;
          }
        `}</style>

      <header style={{
        position: "fixed", top: 0, left: 0, width: "100%",
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(12px)",
        zIndex: 100,
        borderBottom: "1px solid #f0ece4",
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px", height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <Link to="/" className="logo-text">
            Lyn <span className="logo-accent">Beauty</span>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: "40px" }} className="hidden md:flex">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/category/skincare" className="nav-link">Shop</Link>
            <Link to="/aboutus" className="nav-link">About</Link>
            <Link to="/contactus" className="nav-link">Contact</Link>
          </nav>

          {/* Right Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>

            <button className="nav-icon hidden md:block" style={{ background: "none", border: "none", padding: 0 }}>
              <Search size={17} />
            </button>

            {user && !isAdmin && (
              <Link to="/profile" className="nav-icon">
                <UserCircle size={17} />
              </Link>
            )}

            {user && (
              <Link to="/cart" className="nav-icon" style={{ position: "relative" }}>
                <ShoppingCart size={17} />
                {cart.length > 0 && (
                  <span style={{
                    position: "absolute", top: "-8px", right: "-8px",
                    background: "#d4af37", color: "#fff",
                    borderRadius: "50%", width: "16px", height: "16px",
                    fontSize: "9px", display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Inter', sans-serif", fontWeight: "500",
                  }}>
                    {cart.length}
                  </span>
                )}
              </Link>
            )}

            <a href="/order-history" className="nav-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 6H16M8 10H16M10 14H14M5 7h14l1 12H4L5 7z" />
              </svg>
            </a>

            {isAdmin && (
              <Link to="/secret-dashboard" className="btn-nav-primary">
                <Lock size={12} />
                Dashboard
              </Link>
            )}

            {user ? (
              <button className="btn-nav-ghost" onClick={logout}>
                <LogOut size={15} />
                <span className="hidden sm:inline">Log Out</span>
              </button>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <Link to="/signup" className="btn-nav-ghost hidden sm:flex">
                  <UserPlus size={14} />
                  Sign Up
                </Link>
                <Link to="/login" className="btn-nav-primary">
                  <LogIn size={12} />
                  Login
                </Link>
              </div>
            )}

            <button
              className="md:hidden nav-icon"
              style={{ background: "none", border: "none", padding: 0 }}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={`mobile-overlay ${mobileOpen ? "open" : ""}`} onClick={() => setMobileOpen(false)} />

      {/* Mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <button
          onClick={() => setMobileOpen(false)}
          style={{ position: "absolute", top: "28px", right: "28px", background: "none", border: "none", cursor: "pointer", color: "#111" }}
        >
          <X size={20} />
        </button>
        <span className="logo-text" style={{ fontSize: "18px", marginBottom: "8px" }}>
          Lyn <span className="logo-accent">Beauty</span>
        </span>
        {[
          { to: "/", label: "Home" },
          { to: "/category/skincare", label: "Shop" },
          { to: "/aboutus", label: "About" },
          { to: "/contactus", label: "Contact" },
        ].map(({ to, label }) => (
          <Link key={label} to={to} className="nav-link" style={{ fontSize: "13px" }} onClick={() => setMobileOpen(false)}>
            {label}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Navbar;