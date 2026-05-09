import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useUserStore } from "../stores/useUserStore";
import axios from "../lib/axios";

const StarRow = ({ rating }) => (
	<div className='my-2 flex gap-[3px]'>
		{[1, 2, 3, 4, 5].map((s) => (
			<span
				key={s}
				className='text-sm'
				style={{ color: s <= rating ? "#d4af37" : "#e0dbd0" }}
			>
				★
			</span>
		))}
	</div>
);

const AddReview = () => {
	const { user } = useUserStore();
	const { productId } = useParams();

	const [rating, setRating] = useState(5);
	const [comment, setComment] = useState("");
	const [reviews, setReviews] = useState([]);
	const [loading, setLoading] = useState(true);
	const [submitting, setSubmitting] = useState(false);

	useEffect(() => {
		if (!productId) {
			setLoading(false);
			return;
		}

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

	// CHECK IF USER ALREADY REVIEWED
	const hasReviewed = reviews.some(
		(r) => r.userId?._id === user?._id
	);

	const handleAddReview = async () => {
		if (!user) {
			alert("Please login first");
			return;
		}

		// BLOCK SECOND REVIEW
		if (hasReviewed) {
			alert("You already reviewed this product");
			return;
		}

		try {
			setSubmitting(true);

			const res = await axios.post("/review", {
				productId,
				userId: user._id,
				rating,
				comment,
			});

			setReviews((prev) => [res.data.review, ...prev]);

			setComment("");
			setRating(5);
		} catch (error) {
			console.error(error);
			alert("Failed to add review");
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) {
		return (
			<p className='mt-16 text-center font-[Inter] text-sm uppercase tracking-widest text-[#777]'>
				Loading reviews...
			</p>
		);
	}

	return (
		<div className='min-h-screen bg-[#fafaf8] px-4 py-16 text-black'>
			{/* HEADER */}
			<div className='mx-auto mb-14 max-w-3xl text-center'>
				<p className='font-[Inter] text-[10px] font-medium uppercase tracking-[0.3em] text-[#d4af37]'>
					Customer Experience
				</p>

				<h2 className='mt-3 font-[Playfair_Display] text-4xl font-normal'>
					Reviews
				</h2>

				<div className='mx-auto mt-4 h-px w-10 bg-[#d4af37]' />
			</div>

			{/* CONTENT */}
			<div className='mx-auto max-w-3xl'>
				{/* REVIEW LIST */}
				<div className='space-y-0'>
					{reviews.length === 0 ? (
						<p className='py-12 text-center font-[Inter] text-sm tracking-wide text-[#aaa]'>
							No reviews yet — be the first to share your experience.
						</p>
					) : (
						reviews.map((r) => (
							<div
								key={r._id}
								className='border-b border-[#f0ece4] py-8'
							>
								<p className='font-[Inter] text-sm font-semibold text-[#111]'>
									{r.userId?.name || "User"}
								</p>

								<StarRow rating={r.rating} />

								<p className='font-[Inter] text-sm font-semibold text-[#111]'>
									{r.rating}.0 out of 5 stars
								</p>

								<p className='mt-1 font-[Inter] text-[11px] tracking-wide text-[#aaa]'>
									Reviewed on{" "}
									{new Date(r.createdAt).toLocaleDateString("en-US", {
										year: "numeric",
										month: "long",
										day: "numeric",
									})}
								</p>

								<p className='mt-4 font-[Inter] text-sm leading-relaxed text-[#444]'>
									{r.comment}
								</p>

								<div className='mt-4 flex gap-5'>
									{["Helpful", "Report"].map((label) => (
										<button
											key={label}
											className='font-[Inter] text-[11px] tracking-[0.08em] text-[#999] transition-colors duration-200 hover:text-[#111] hover:underline'
										>
											{label}
										</button>
									))}
								</div>
							</div>
						))
					)}
				</div>

				{/* REVIEW FORM */}
				<div className='mt-16 border-t border-[#f0ece4] pt-12'>
					<h3 className='mb-8 font-[Playfair_Display] text-2xl font-normal'>
						Write a Review
					</h3>

					{/* ALREADY REVIEWED */}
					{hasReviewed ? (
						<div className='rounded-2xl border border-[#f0ece4] bg-white px-6 py-5'>
							<p className='font-[Inter] text-sm text-[#777]'>
								You already reviewed this product.
							</p>
						</div>
					) : (
						<>
							<label className='mb-2 block font-[Inter] text-[10px] uppercase tracking-[0.15em] text-[#999]'>
								Your Rating
							</label>

							<select
								value={rating}
								onChange={(e) => setRating(Number(e.target.value))}
								className='mb-6 w-full appearance-none border border-[#f0ece4] bg-white px-4 py-3 font-[Inter] text-sm text-[#111] outline-none transition-colors duration-300 focus:border-[#d4af37]'
							>
								{[
									[5, "Exceptional"],
									[4, "Very Good"],
									[3, "Good"],
									[2, "Fair"],
									[1, "Poor"],
								].map(([s, label]) => (
									<option key={s} value={s}>
										{s} ⭐ — {label}
									</option>
								))}
							</select>

							<label className='mb-2 block font-[Inter] text-[10px] uppercase tracking-[0.15em] text-[#999]'>
								Your Experience
							</label>

							<textarea
								value={comment}
								onChange={(e) => setComment(e.target.value)}
								placeholder='Share your experience with this product...'
								className='h-32 w-full resize-none border border-[#f0ece4] bg-white px-4 py-4 font-[Inter] text-sm text-[#111] outline-none transition-colors duration-300 focus:border-[#d4af37]'
							/>

							<button
								onClick={handleAddReview}
								disabled={submitting}
								className='mt-4 w-full bg-[#111] py-4 font-[Inter] text-[11px] uppercase tracking-[0.25em] text-white transition-all duration-300 hover:bg-[#d4af37] hover:text-black disabled:cursor-not-allowed disabled:opacity-50'
							>
								{submitting ? "Posting..." : "Submit Review"}
							</button>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

export default AddReview;