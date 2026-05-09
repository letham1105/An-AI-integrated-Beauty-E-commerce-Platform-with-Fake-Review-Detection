import FeaturedProducts from "../components/FeaturedProducts";
import { useProductStore } from "../stores/useProductStore";
import { useEffect } from "react";

const testimonials = [
  {
    name: "John Doe",
    rating: 5,
    comment: "This is an amazing service! Highly recommended.",
    image: "https://i.pinimg.com/736x/27/72/fc/2772fcb68543a339d7da0e20d3a9b283.jpg",
  },
  {
    name: "Jane Smith",
    rating: 4,
    comment: "Great experience, I loved the quality of the products.",
    image: "https://i.pinimg.com/736x/5c/2c/71/5c2c71a48d6d1a166c529c2c9d2c7348.jpg",
  },
  {
    name: "Alex Johnson",
    rating: 5,
    comment: "Exceptional customer service and quick delivery.",
    image: "https://i.pinimg.com/736x/0d/89/09/0d89090029bf0fe9402b91b8ea086f69.jpg",
  },
];

const StarRating = ({ count }) => (
  <div className="flex justify-center gap-1">
    {Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < count ? "#d4af37" : "#e0d9cc", fontSize: "16px" }}>
        ★
      </span>
    ))}
  </div>
);

const About1 = () => {
  const { fetchFeaturedProducts, products, isLoading } = useProductStore();

  useEffect(() => {
    fetchFeaturedProducts();
  }, [fetchFeaturedProducts]);

  return (
    <>
      {/* ── Why Choose Us ── */}
      <section className="overflow-hidden pt-20 pb-12 lg:pt-[120px] lg:pb-[90px] bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between -mx-4">
            {/* Images grid */}
            <div className="w-full px-4 lg:w-6/12">
              <div className="flex items-center -mx-3 sm:-mx-4">
                <div className="w-full px-3 sm:px-4 xl:w-1/2">
                  <div className="py-3 sm:py-4">
                    <img
                      src="https://zinbleacademy.com/wp-content/uploads/2020/12/432654181_3635321470062827_1147233891994384743_n.jpg"
                      alt="Brand image 1"
                      className="w-full rounded-2xl"
                    />
                  </div>
                  <div className="py-3 sm:py-4">
                    <img
                      src="https://i.ytimg.com/vi/2NQ4V7_VwlI/oar2.jpg?sqp=-oaymwEYCJgDENAFSFqQAgHyq4qpAwcIARUAAIhC&rs=AOn4CLAwwKp8nwASMq-OsxS4mwaGG0cNUA&usqp=CCk"
                      alt="Brand image 2"
                      className="w-full rounded-2xl"
                    />
                  </div>
                </div>
                <div className="w-full px-3 sm:px-4 xl:w-1/2">
                  <div className="relative z-10 my-4">
                    <img
                      src="https://i.pinimg.com/736x/89/8b/c3/898bc3b8da71bc9ef4b34b85aea8ce42.jpg"
                      alt="Brand image 3"
                      className="w-full rounded-2xl"
                    />
                    {/* Dot pattern accent */}
                    <span className="absolute -right-7 -bottom-7 z-[-1]">
                      <svg width={134} height={106} viewBox="0 0 134 106" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {[...Array(10)].map((_, col) =>
                          [104, 89.33, 74.67, 60, 45.33, 30.99, 16.33, 1.67].map((cy, row) => (
                            <circle
                              key={`${col}-${row}`}
                              cx={[1.67, 16.33, 31, 45.67, 60.33, 74.67, 88.67, 103, 117.67, 132][col]}
                              cy={cy}
                              r="1.66667"
                              fill="#d4af37"
                              opacity="0.4"
                            />
                          ))
                        )}
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div className="w-full px-4 lg:w-1/2 xl:w-5/12">
              <div className="mt-10 lg:mt-0">
                <span
                  className="block mb-4 text-sm font-semibold uppercase tracking-[0.18em]"
                  style={{ color: "#d4af37", fontFamily: "'Inter', sans-serif" }}
                >
                  Why Choose Us
                </span>
                <h2
                  className="mb-5 text-3xl font-bold text-gray-900 sm:text-[40px]/[48px]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Make your customers happy by giving services.
                </h2>
                <p className="mb-5 text-base text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
            Discover premium skincare and beauty essentials designed to enhance your natural glow. From nourishing serums to
            luxurious makeup collections, we carefully curate products that combine quality, elegance, and self-care for every
            beauty routine.
            </p>

            <p className="mb-8 text-base text-gray-600" style={{ fontFamily: "'Inter', sans-serif" }}>
            At our beauty store, we believe skincare is more than a routine — it's a moment of confidence and self-love.
            Whether you're searching for everyday essentials or indulgent treatments, our collection is crafted to help you
            feel radiant inside and out.
            </p>
                            <a
                  href="#"
                  className="inline-flex items-center justify-center py-3 px-8 text-sm font-medium text-white transition-all duration-300"
                  style={{ fontFamily: "'Inter', sans-serif", backgroundColor: "#111", letterSpacing: "0.05em" }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#d4af37")}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#111")}
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-4" style={{ backgroundColor: "#fafaf8" }}>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <span
              className="block text-xs font-semibold uppercase tracking-[0.2em] mb-4"
              style={{ color: "#d4af37", fontFamily: "'Inter', sans-serif" }}
            >
              Our Clients
            </span>
            <h2
              className="text-4xl font-bold text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What Our Customers Say
            </h2>
            <div className="mx-auto mt-5 h-px w-16" style={{ backgroundColor: "#d4af37" }} />
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center bg-white p-8 transition-all duration-300"
                style={{ border: "1px solid #f0ece4" }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 36px rgba(212,175,55,0.12)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover mb-4"
                  style={{ border: "2px solid #f0ece4" }}
                />
                <StarRating count={t.rating} />
                <p
                  className="mt-4 text-sm leading-relaxed text-gray-500 italic"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  &ldquo;{t.comment}&rdquo;
                </p>
                <p
                  className="mt-4 text-base font-semibold text-gray-900"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      {!isLoading && products.length > 0 && (
        <FeaturedProducts featuredProducts={products} />
      )}
    </>
  );
};

export default About1;