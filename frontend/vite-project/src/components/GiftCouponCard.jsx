import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Gift, TicketPercent } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";

const GiftCouponCard = () => {
	const [userInputCode, setUserInputCode] = useState("");

	const {
		coupon,
		isCouponApplied,
		applyCoupon,
		getMyCoupon,
		removeCoupon,
	} = useCartStore();

	useEffect(() => {
		getMyCoupon();
	}, [getMyCoupon]);

	useEffect(() => {
		if (coupon) setUserInputCode(coupon.code);
	}, [coupon]);

	const handleApplyCoupon = () => {
		if (!userInputCode) return;
		applyCoupon(userInputCode);
	};

	const handleRemoveCoupon = async () => {
		await removeCoupon();
		setUserInputCode("");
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
					Exclusive Offer
				</p>

				<h2
					className='text-3xl text-[#111]'
					style={{ fontFamily: "'Playfair Display', serif" }}
				>
					 Coupon Card
				</h2>
			</div>

			<div className='space-y-6'>
				{/* Input */}
				<div className='space-y-3'>
					<label
						htmlFor='voucher'
						className='block text-sm text-[#555]'
						style={{ fontFamily: "'Inter', sans-serif" }}
					>
						Do you have a voucher or gift card?
					</label>

					<div className='relative'>
						<input
							type='text'
							id='voucher'
							placeholder='Enter your code here'
							value={userInputCode}
							onChange={(e) => setUserInputCode(e.target.value)}
							className='w-full rounded-2xl border border-[#f0ece4] bg-[#fafaf8] px-5 py-4 pr-14 text-sm text-[#111] outline-none transition-all duration-300 placeholder:text-[#999] focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20'
							style={{ fontFamily: "'Inter', sans-serif" }}
							required
						/>

						<TicketPercent
							size={18}
							className='absolute right-5 top-1/2 -translate-y-1/2 text-[#d4af37]'
						/>
					</div>
				</div>

				{/* Apply Button */}
				<motion.button
					type='button'
					whileHover={{ scale: 1.02 }}
					whileTap={{ scale: 0.98 }}
					onClick={handleApplyCoupon}
					className='flex w-full items-center justify-center rounded-full bg-[#111] px-6 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#d4af37] hover:text-black'
					style={{ fontFamily: "'Inter', sans-serif" }}
				>
					Apply Code
				</motion.button>

				{/* Applied Coupon */}
				{isCouponApplied && coupon && (
					<div className='rounded-3xl border border-[#f0ece4] bg-[#fafaf8] p-5'>
						<div className='mb-3 flex items-center gap-2'>
							<Gift size={18} className='text-[#d4af37]' />

							<h3
								className='text-xl text-[#111]'
								style={{ fontFamily: "'Playfair Display', serif" }}
							>
								Applied Coupon
							</h3>
						</div>

						<p
							className='mb-5 text-sm text-[#777]'
							style={{ fontFamily: "'Inter', sans-serif" }}
						>
							{coupon.code} — {coupon.discountPercentage}% OFF
						</p>

						<motion.button
							type='button'
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}
							onClick={handleRemoveCoupon}
							className='flex w-full items-center justify-center rounded-full border border-red-200 bg-red-50 px-6 py-3 text-sm font-medium text-red-500 transition-all duration-300 hover:bg-red-100'
							style={{ fontFamily: "'Inter', sans-serif" }}
						>
							Remove Coupon
						</motion.button>
					</div>
				)}

				{/* Available Coupon */}
				{coupon && (
					<div className='rounded-3xl border border-[#f0ece4] p-5'>
						<h3
							className='mb-3 text-xl text-[#111]'
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							Your Available Coupon
						</h3>

						<p
							className='text-sm text-[#777]'
							style={{ fontFamily: "'Inter', sans-serif" }}
						>
							{coupon.code} — {coupon.discountPercentage}% OFF
						</p>
					</div>
				)}
			</div>
		</motion.div>
	);
};

export default GiftCouponCard;