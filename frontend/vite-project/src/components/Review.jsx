import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../lib/axios";

// ─── Star Row ────────────────────────────────────────────────
const StarRow = ({ rating }) => (
  <div className="flex gap-[2px] mt-1.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <span
        key={s}
        className="text-sm"
        style={{ color: s <= rating ? "#d4af37" : "#e6e0d6" }}
      >
        ★
      </span>
    ))}
  </div>
);

// ─── Rating Summary Bar ──────────────────────────────────────
const RatingSummary = ({ reviews }) => {
  if (!reviews.length) return null;

  const avg = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    pct: Math.round((reviews.filter((r) => r.rating === star).length / reviews.length) * 100),
  }));

  return (
    <div className="bg-white border border-[#f0ece4] px-10 py-8 flex items-center gap-14 mb-px">
      {/* Score */}
      <div className="shrink-0 text-center">
        <p className="font-[Playfair_Display] text-5xl font-normal text-[#111] leading-none">
          {avg}
        </p>
        <StarRow rating={Math.round(avg)} />
        <p className="text-[14px] font-[Inter] text-[#aaa] tracking-wide mt-2 uppercase">
          {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
        </p>
      </div>

      {/* Bars */}
      <div className="flex-1 space-y-2">
        {counts.map(({ star, pct }) => (
          <div key={star} className="flex items-center gap-3">
            <span className="text-[11px] font-[Inter] text-[#aaa] w-3 shrink-0">{star}</span>
            <div className="flex-1 h-[3px] bg-[#f0ece4] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#d4af37] rounded-full transition-all duration-700"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-[11px] font-[Inter] text-[#aaa] w-7 text-right">{pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Main Component ──────────────────────────────────────────
const AddReview = () => {
  const { productId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!productId) return;

    const fetchReviews = async () => {
      try {
        const res = await axios.get(`/review/${productId}`);
        setReviews(res.data.reviews || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [productId]);

  if (loading) {
    return (
      <p className="text-center text-[#aaa] font-[Inter] text-[10px] tracking-[0.3em] uppercase mt-20">
        Loading reviews...
      </p>
    );
  }

  const visibleReviews = expanded ? reviews : reviews.slice(0, 3);

  return (
    <div className="bg-[#fafaf8] py-20 px-4 text-black">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto text-center mb-14">
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37] font-[Inter] font-medium">
          Customer Insights
        </span>
        <h2 className="mt-3 text-4xl font-[Playfair_Display] font-normal text-[#111]">
          Customer Reviews
        </h2>
        <div className="w-10 h-px bg-[#d4af37] mx-auto mt-4" />
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto">
        {reviews.length === 0 ? (
          <p className="text-center text-[#aaa] font-[Inter] text-sm py-16">
            No reviews yet — be the first to share your experience.
          </p>
        ) : (
          <>
            {/* RATING SUMMARY */}
            <RatingSummary reviews={reviews} />

            {/* REVIEW CARDS */}
            <div>
              {visibleReviews.map((r, i) => (
                <div
                  key={r._id}
                  className={`
                    bg-white border border-[#f0ece4] px-10 py-8
                    ${i !== 0 ? "border-t-0" : ""}
                    hover:bg-[#fdfcf9] transition-colors duration-300
                  `}
                >
                  {/* USER */}
                  <p className="font-[Inter] text-sm font-semibold text-[#111]">
                    {r.userId?.name || "User"}
                  </p>

                  {/* STARS */}
                  <StarRow rating={r.rating} />

                  {/* RATING + SUMMARY */}
                  <p className="mt-2 font-[Inter] text-sm font-semibold text-[#111]">
                    {r.rating}.0 out of 5 stars
                    {r.summary && (
                      <span className="ml-2 font-normal text-[#666]">
                        {r.summary}
                      </span>
                    )}
                  </p>

                  {/* DATE */}
                  <p className="text-[11px] text-[#aaa] mt-1 font-[Inter] tracking-wide">
                    Reviewed on{" "}
                    {new Date(r.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>

                  {/* COMMENT */}
                  <p className="mt-4 text-sm text-[#444] font-[Inter] leading-[1.85]">
                    {r.comment}
                  </p>

                  {/* ACTIONS */}
                  <div className="flex gap-5 mt-4">
                    {["Helpful", "Report"].map((t) => (
                      <button
                        key={t}
                        className="text-[10px] font-[Inter] tracking-[0.2em] uppercase text-[#bbb] hover:text-[#111] transition-colors duration-200"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* SEE MORE */}
            {reviews.length > 3 && (
              <div className="text-center mt-12">
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="text-[10px] font-[Inter] tracking-[0.3em] uppercase text-[#d4af37] hover:text-[#111] transition-colors duration-300"
                >
                  {expanded ? "Show Less ↑" : "See All Reviews ↓"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AddReview;