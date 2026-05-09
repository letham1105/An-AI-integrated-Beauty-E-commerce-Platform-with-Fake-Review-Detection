import { BarChart, PlusCircle, ShoppingBasket, User } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import AnalyticsTab from "../components/AnalyticsTab";
import CreateProductForm from "../components/CreateProductForm";
import ProductsList from "../components/ProductsList";
import { useProductStore } from "../stores/useProductStore";
import UserList from "../components/UserList";

const tabs = [
  { id: "create", label: "Create Product", icon: PlusCircle },
  { id: "products", label: "Products", icon: ShoppingBasket },
  { id: "users", label: "Users", icon: User },
  { id: "analytics", label: "Analytics", icon: BarChart },
];

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState("create");
  const { fetchAllProducts } = useProductStore();

  useEffect(() => {
    fetchAllProducts();
  }, [fetchAllProducts]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');

        .admin-page {
          min-height: 100vh;
          background-color: #fafaf8;
          font-family: 'Inter', sans-serif;
        }

        .admin-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 500;
          color: #1a1a1a;
          letter-spacing: -0.01em;
          text-align: center;
          margin-bottom: 8px;
        }

        .admin-subtitle {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d4af37;
          text-align: center;
          display: block;
          margin-bottom: 12px;
        }

        .divider-line {
          display: inline-block;
          width: 36px;
          height: 1px;
          background: #d4af37;
          vertical-align: middle;
          margin: 0 10px;
          opacity: 0.6;
        }

        /* ── Tab bar ── */
        .tab-bar {
          display: flex;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }

        .tab-btn {
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          border-radius: 1px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: background 0.25s, color 0.25s, border-color 0.25s, box-shadow 0.25s;
          white-space: nowrap;
        }

        .tab-btn.inactive {
          background: #fff;
          color: #888;
          border-color: #e8e2d9;
        }

        .tab-btn.inactive:hover {
          background: #fff;
          color: #1a1a1a;
          border-color: #d4af37;
        }

        .tab-btn.active {
          background: #111;
          color: #fff;
          border-color: #111;
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
        }

        .tab-btn svg {
          width: 15px;
          height: 15px;
          flex-shrink: 0;
        }

        /* Active tab underline accent */
        .tab-btn.active::after {
          content: '';
          display: block;
          width: 100%;
          height: 2px;
          background: #d4af37;
        }

        /* Header separator */
        .header-sep {
          width: 48px;
          height: 1px;
          background: linear-gradient(to right, transparent, #d4af37, transparent);
          margin: 16px auto 40px;
        }
      `}</style>

      <div className="admin-page">
        <div className="container mx-auto px-6 xl:px-8 py-16">

          {/* ── Page Header ── */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-10"
          >
            <span className="admin-subtitle">
            </span>
            <h1 className="admin-title">Admin Dashboard</h1>
            <div className="header-sep" />
          </motion.div>

          {/* ── Tab Bar ── */}
          <motion.div
            className="tab-bar"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-btn ${activeTab === tab.id ? "active" : "inactive"}`}
              >
                <tab.icon />
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* ── Tab Content ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {activeTab === "create"    && <CreateProductForm />}
              {activeTab === "products"  && <ProductsList />}
              {activeTab === "users"     && <UserList />}
              {activeTab === "analytics" && <AnalyticsTab />}
            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </>
  );
};

export default AdminPage;