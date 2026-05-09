import { motion } from "framer-motion";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";

const CartItem = ({ item }) => {
	const { removeFromCart, updateQuantity } = useCartStore();

	return (
		<motion.div
			whileHover={{ scale: 1.02 }}
			transition={{ duration: 0.3 }}
			className='overflow-hidden rounded-[28px] border border-[#f0ece4] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(212,175,55,0.12)]'
		>
			<div className='flex flex-col gap-6 p-5 md:flex-row md:items-center md:p-6'>
				{/* Product Image */}
				<div className='group relative overflow-hidden rounded-[24px] bg-[#fafaf8]'>
					<img
						src={item.image}
						alt={item.name}
						className='h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[180px] md:w-[180px]'
					/>
				</div>

				{/* Product Info */}
				<div className='flex flex-1 flex-col justify-between gap-6'>
					<div className='space-y-3'>
						<h3
							className='text-2xl text-[#111]'
							style={{ fontFamily: "'Playfair Display', serif" }}
						>
							{item.name}
						</h3>

						<p
							className='text-sm leading-relaxed text-[#777]'
							style={{ fontFamily: "'Inter', sans-serif" }}
						>
							{item.description}
						</p>
					</div>

					<div className='flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'>
						{/* Quantity Controls */}
						<div className='flex items-center gap-3'>
							<button
								onClick={() => updateQuantity(item._id, item.quantity - 1)}
								className='flex h-10 w-10 items-center justify-center rounded-full border border-[#f0ece4] bg-[#fafaf8] text-[#111] transition-all duration-300 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black'
							>
								<Minus size={16} />
							</button>

							<span
								className='min-w-[24px] text-center text-base text-[#111]'
								style={{ fontFamily: "'Inter', sans-serif" }}
							>
								{item.quantity}
							</span>

							<button
								onClick={() => updateQuantity(item._id, item.quantity + 1)}
								className='flex h-10 w-10 items-center justify-center rounded-full border border-[#f0ece4] bg-[#fafaf8] text-[#111] transition-all duration-300 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black'
							>
								<Plus size={16} />
							</button>
						</div>

						{/* Price + Remove */}
						<div className='flex items-center justify-between gap-6'>
							<p
								className='text-xl text-[#111]'
								style={{ fontFamily: "'Inter', sans-serif" }}
							>
								${item.price}
							</p>

							<button
								onClick={() => removeFromCart(item._id)}
								className='flex h-10 w-10 items-center justify-center rounded-full border border-[#f0ece4] text-[#777] transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-500'
							>
								<Trash2 size={18} />
							</button>
						</div>
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default CartItem;