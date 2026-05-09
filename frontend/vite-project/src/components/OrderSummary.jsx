import { motion } from "framer-motion";
import { useCartStore } from "../stores/useCartStore";
import { Link } from "react-router-dom";
import { MoveRight, MapPin } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import axios from "../lib/axios";
import { useState } from "react";

const stripePromise = loadStripe(
	"pk_test_51QNGHSFA3LCDh5tCDYse7F1VClDpAEFiy4tauq3dLJ7hepY5x48LBozrjia4BVULQAPJ3cRiU98p45DTQu10w4aE00Bh7ntS2J"
);

const OrderSummary = () => {
	const { total, subtotal, coupon, isCouponApplied, cart } = useCartStore();

	const savings = subtotal - total;

	const formattedSubtotal = subtotal.toFixed(2);
	const formattedTotal = total.toFixed(2);
	const formattedSavings = savings.toFixed(2);

	const [shippingAddress, setShippingAddress] = useState("");
	const [error] = useState("");

	const handlePayment = async () => {
		const stripe = await stripePromise;

		const res = await axios.post("/payments/create-checkout-session", {
			products: cart,
			couponCode: coupon ? coupon.code : null,
			shippingAddress,
		});

		const session = res.data;

		const result = await stripe.redirectToCheckout({
			sessionId: session.id,
		});

		if (result.error) {
			console.error("Error:", result.error);
		}
	};

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className='rounded-[32px] border border-[#f0ece4] bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-8'
		>
			{/* Header */}
			<div className='mb-8'>
				<p
					className='mb-2 text-xs uppercase tracking-[0.05em] text-[#d4af37]'
					style={{ fontFamily: "'Inter', sans-serif" }}
				>
					Secure Checkout
				</p>

				<h2
					className='text-3xl text-[#111]'
					style={{ fontFamily: "'Playfair Display', serif" }}
				>
					Order Summary
				</h2>
			</div>

			<div className='space-y-8'>
				{/* Pricing */}
				<div className='space-y-4'>
					<dl className='flex items-center justify-between'>
						<dt
							className='text-[15px] text-[#777]'
							style={{ fontFamily: "'Inter', sans-serif" }}
						>
							Original Price
						</dt>

						<dd
							className='text-[15px] text-[#111]'
							style={{ fontFamily: "'Inter', sans-serif" }}
						>
							${formattedSubtotal}
						</dd>
					</dl>

					{savings > 0 && (
						<dl className='flex items-center justify-between'>
							<dt
								className='text-[15px] text-[#777]'
								style={{ fontFamily: "'Inter', sans-serif" }}
							>
								Savings
							</dt>

							<dd
								className='text-[15px] text-[#111]'
								style={{ fontFamily: "'Inter', sans-serif" }}
							>
								-${formattedSavings}
							</dd>
						</dl>
					)}

					{coupon && isCouponApplied && (
						<dl className='flex items-center justify-between'>
							<dt
								className='text-[15px] text-[#777]'
								style={{ fontFamily: "'Inter', sans-serif" }}
							>
								Coupon ({coupon.code})
							</dt>

							<dd
								className='text-[15px] text-[#111]'
								style={{ fontFamily: "'Inter', sans-serif" }}
							>
								-{coupon.discountPercentage}%
							</dd>
						</dl>
					)}

					<div className='border-t border-[#f0ece4] pt-5'>
						<dl className='flex items-center justify-between'>
							<dt
								className='text-lg text-[#111]'
								style={{ fontFamily: "'Playfair Display', serif" }}
							>
								Total
							</dt>

							<dd
								className='text-xl text-[#111]'
								style={{ fontFamily: "'Inter', sans-serif" }}
							>
								${formattedTotal}
							</dd>
						</dl>
					</div>
				</div>

				{/* Shipping Address */}
				<div className='space-y-4'>
					<div className='flex items-center gap-2'>
						<MapPin size={18} className='text-[#d4af37]' />

						<h3
							className='text-xl text-[#111]'
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							Shipping Address
						</h3>
					</div>

					<input
						type='text'
						placeholder='Enter your shipping address'
						value={shippingAddress}
						onChange={(e) => setShippingAddress(e.target.value)}
						className='w-full rounded-2xl border border-[#f0ece4] bg-[#fafaf8] px-5 py-4 text-[#111] outline-none transition-all duration-300 placeholder:text-[#999] focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20'
						style={{ fontFamily: "'Inter', sans-serif" }}
					/>

					{error && (
						<p
							className='text-sm text-red-500'
							style={{ fontFamily: "'Inter', sans-serif" }}
						>
							{error}
						</p>
					)}
				</div>

				{/* Checkout Button */}
				<motion.button
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
					onClick={handlePayment}
					className='flex w-full items-center justify-center rounded-full bg-[#111] px-6 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#d4af37] hover:text-black'
					style={{ fontFamily: "'Inter', sans-serif" }}
				>
					Proceed to Checkout
				</motion.button>

				{/* Continue Shopping */}
				<div className='flex items-center justify-center gap-2 pt-2'>
					<span
						className='text-sm text-[#999]'
						style={{ fontFamily: "'Inter', sans-serif" }}
					>
						or
					</span>

					<Link
						to='/'
						className='inline-flex items-center gap-2 text-sm text-[#111] transition-colors duration-300 hover:text-[#d4af37]'
						style={{ fontFamily: "'Inter', sans-serif" }}
					>
						Continue Shopping
						<MoveRight size={16} />
					</Link>
				</div>
			</div>
		</motion.div>
	);
};

export default OrderSummary;