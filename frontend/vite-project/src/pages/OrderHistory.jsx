import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import axios from "../lib/axios";

const OrderHistory = () => {
  const { user } = useUserStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !user._id) { navigate("/login"); return; }

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`/order/${user._id}`);
        setOrders(response.data.orders || []);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  if (loading) {
    return (
      <p className="text-center text-[#777] mt-16 font-[Inter] text-sm tracking-widest uppercase">
        Loading your orders...
      </p>
    );
  }

  return (
    <div className="bg-[#fafaf8] min-h-screen px-4 py-16 text-black">

      {/* HEADER */}
      <div className="text-center mb-16">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37] font-[Inter] font-medium">
          Order Journey
        </p>
        <h2 className="text-4xl mt-3 font-[Playfair_Display] font-normal text-[#111]">
          Order History
        </h2>
        <div className="w-10 h-px bg-[#d4af37] mx-auto mt-4" />
      </div>

      {/* ORDERS */}
      <div className="max-w-4xl mx-auto space-y-8">
        {orders.length === 0 ? (
          <p className="text-center text-[#aaa] font-[Inter] text-sm tracking-wide py-16">
            You haven't placed any orders yet.
          </p>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="bg-white border border-[#f0ece4] p-8 transition-all duration-400 hover:shadow-[0_8px_40px_rgba(212,175,55,0.10)] hover:scale-[1.01]"
            >
              {/* ORDER META */}
              <div className="flex items-start justify-between mb-8 pb-6 border-b border-[#f0ece4]">
                <div>
                  <p className="text-[10px] font-[Inter] uppercase tracking-[0.2em] text-[#aaa] mb-1">
                    Order ID
                  </p>
                  <p className="font-[Inter] text-xs text-[#777] font-medium tracking-wide">
                    {order._id}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-[Inter] uppercase tracking-[0.2em] text-[#aaa] mb-1">
                    Total
                  </p>
                  <p className="font-[Playfair_Display] text-xl font-normal text-[#111]">
                    ${order.totalAmount.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* PRODUCTS */}
              <div className="space-y-6">
                {order.products
                  .filter((item) => item.product)
                  .map((item) => (
                    <div
                      key={item.product._id}
                      className="flex items-center justify-between gap-6"
                    >
                      <div className="flex-1">
                        <p className="font-[Playfair_Display] text-lg font-normal text-[#111]">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-[#999] font-[Inter] mt-1 tracking-wide">
                          {item.quantity} {item.quantity === 1 ? "piece" : "pieces"} · ${item.price.toFixed(2)}
                        </p>
                      </div>

                      <button
                        onClick={() => navigate(`/review/${item.product._id}`)}
                        className="shrink-0 bg-[#111] text-white px-6 py-2.5 text-[10px] font-[Inter] tracking-[0.2em] uppercase transition-all duration-350 hover:bg-[#d4af37] hover:text-black"
                      >
                        Add Review
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderHistory;