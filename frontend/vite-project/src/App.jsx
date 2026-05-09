import { Navigate, Route, Routes } from "react-router-dom";


import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import CategoryPage from "./pages/CategoryPage";
import Aboutus from "./pages/Aboutus.jsx";
import Contactus from "./pages/Contactus.jsx";

import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import { useUserStore } from "./stores/useUserStore";
import { useEffect } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import CartPage from "./pages/CartPage";
import { useCartStore } from "./stores/useCartStore";
import PurchaseSuccessPage from "./pages/PurchaseSuccessPage";
import PurchaseCancelPage from "./pages/PurchaseCancelPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProfilePage from "./pages/ProfilePage";
import OrderHistory from "./pages/OrderHistory";
import EventEmitter from 'events';
import AddReview from "./components/AddReview.jsx";


function App() {
	const { user, checkAuth, checkingAuth } = useUserStore();
	const { getCartItems } = useCartStore();

	useEffect(() => {
		checkAuth();
	}, [checkAuth]);

	useEffect(() => {
		if (!user) return;

		getCartItems();
	}, [getCartItems, user]);
  
  EventEmitter.defaultMaxListeners = 20;
	if (checkingAuth) return <LoadingSpinner />;

	return (
		<div className='min-h-screen bg-white text-white relative overflow-hidden'>
			{/* Background gradient */}
			<div className='absolute inset-0 overflow-hidden'>
				<div className='absolute inset-0'>
					<div className='absolute top-0 left-1/2 -translate-x-1/2 w-full h-full ]' />
				</div>
			</div>

			<div className='relative z-50 pt-20'>
				<Navbar />
				<Routes>
					<Route path='/' element={<HomePage />} />
          <Route path='/aboutus' element={<Aboutus />} />
          <Route path='/contactus' element={<Contactus />} />
					<Route path='/signup' element={!user ? <SignUpPage /> : <Navigate to='/' />} />
					<Route path='/login' element={!user ? <LoginPage /> : <Navigate to='/' />} />
					<Route
						path='/secret-dashboard'
						element={user?.role === "admin" ? <AdminPage /> : <Navigate to='/login' />}
					/>
					<Route path='/category/:category' element={<CategoryPage />} />
					<Route path="/product/:productId" element={<ProductDetailPage />} />
					<Route path='/cart' element={user ? <CartPage /> : <Navigate to='/login' />} />
					<Route
						path='/purchase-success'
						element={user ? <PurchaseSuccessPage /> : <Navigate to='/login' />}
					/>
					<Route path='/purchase-cancel' element={user ? <PurchaseCancelPage /> : <Navigate to='/login' />} />
				  <Route path="/order-history" element={<OrderHistory/>}/>
          <Route path="/review/:productId" element={<AddReview />} />

          <Route path="/profile" element={<ProfilePage />} />
          
				</Routes>
				
			</div>
			<Toaster />
      <footer style={{ background: "#111", color: "#ccc", fontFamily: "'Inter', sans-serif" }}>
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&family=Inter:wght@300;400;500&display=swap');

    .ft-link {
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      font-weight: 400;
      color: #ccc;
      text-decoration: none;
      transition: color 0.3s;
      display: block;
    }

    .ft-link:hover {
      color: #d4af37;
    }

    .ft-social {
      width: 40px;
      height: 40px;
      border: 1px solid #333;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #aaa;
      text-decoration: none;
      transition: all 0.3s ease;
    }

    .ft-social:hover {
      border-color: #d4af37;
      color: #d4af37;
      transform: scale(1.05);
    }

    .ft-col-heading {
      font-family: 'Inter', sans-serif;
      font-size: 11px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: #fff;
      font-weight: 500;
      margin: 0 0 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid #222;
    }
  `}</style>

  {/* Main footer */}
  <div style={{
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "80px 40px 60px",
    display: "grid",
    gridTemplateColumns: "1.6fr 1fr 1fr 1fr",
    gap: "60px"
  }}>

    {/* Brand */}
    <div>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "26px",
        color: "#fff",
        letterSpacing: "0.06em",
        marginBottom: "20px"
      }}>
        Lyn <em style={{ color: "#d4af37", fontStyle: "italic" }}>Beauty</em>
      </div>

      <p style={{
        fontSize: "14px",
        fontWeight: "400",
        color: "#bbb",
        lineHeight: "1.8",
        maxWidth: "260px",
        marginBottom: "32px"
      }}>
        Premium skincare and cosmetics crafted with the finest ingredients. Beauty made simple, pure, and intentional.
      </p>

      <div style={{ display: "flex", gap: "10px" }}>
        {["facebook", "instagram", "tiktok"].map((type, i) => (
          <a key={i} href="#" className="ft-social">
            <span style={{ fontSize: "12px" }}>{type[0].toUpperCase()}</span>
          </a>
        ))}
      </div>
    </div>

    {/* Explore */}
    <div>
      <p className="ft-col-heading">Explore</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <a href="/" className="ft-link">Home</a>
        <a href="/category/skincare" className="ft-link">Shop</a>
        <a href="/aboutus" className="ft-link">About Us</a>
        <a href="/contactus" className="ft-link">Contact</a>
      </div>
    </div>

    {/* Support */}
    <div>
      <p className="ft-col-heading">Support</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <a href="/order-history" className="ft-link">Order History</a>
        <a href="/cart" className="ft-link">My Cart</a>
        <a href="/profile" className="ft-link">My Account</a>
        <a href="/contactus" className="ft-link">Help Center</a>
      </div>
    </div>

    {/* Featured */}
    <div>
      <p className="ft-col-heading">Featured</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
        {[
          "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=200",
          "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=200",
          "https://images.unsplash.com/photo-1583241475880-083f84372725?w=200",
          "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200",
        ].map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            style={{
              width: "100%",
              aspectRatio: "1",
              objectFit: "cover",
              opacity: 0.7,
              transition: "all 0.3s"
            }}
            onMouseEnter={e => {
              e.target.style.opacity = "1";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={e => {
              e.target.style.opacity = "0.7";
              e.target.style.transform = "scale(1)";
            }}
          />
        ))}
      </div>
    </div>
  </div>

  {/* Divider */}
  <div style={{
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 40px"
  }}>
    <div style={{
      height: "1px",
      background: "linear-gradient(to right, transparent, #d4af37, transparent)"
    }} />
  </div>

  {/* Bottom */}
  <div style={{
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "24px 40px",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px"
  }}>
    <p style={{
      fontSize: "12px",
      color: "#aaa",
      margin: 0,
      letterSpacing: "0.05em"
    }}>
      © 2024 Lyn Beauty. All rights reserved.
    </p>

    <div style={{ display: "flex", gap: "24px" }}>
      <a href="#" className="ft-link" style={{ fontSize: "12px" }}>Privacy</a>
      <a href="#" className="ft-link" style={{ fontSize: "12px" }}>Terms</a>
      <a href="#" className="ft-link" style={{ fontSize: "12px" }}>Cookies</a>
    </div>
  </div>
</footer>


		</div>
	);
}




export default App;
