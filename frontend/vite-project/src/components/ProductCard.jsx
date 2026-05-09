import toast from "react-hot-toast";
import { ShoppingCart } from "lucide-react";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStore";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
	const { user } = useUserStore();
	const { addToCart } = useCartStore();

	const handleAddToCart = (e) => {
		e.stopPropagation();
		e.preventDefault();

		if (!user) {
			toast.error("Please login to add products to cart", { id: "login" });
			return;
		}

		addToCart(product);
		toast.success("Added to cart!", { id: "cart" });
	};

	return (
		<>
			<style>{`
				.product-card {
					background: #ffffff;
					border: 1px solid #f0ece4;
					border-radius: 12px;
					overflow: hidden;
					display: flex;
					flex-direction: column;
					transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
					text-decoration: none;
					color: inherit;
					height: 100%;
				}

				.product-card:hover {
					transform: translateY(-12px) scale(1.04);
					box-shadow: 0 30px 70px rgba(212,175,55,0.18);
					border-color: #d4af37;
				}

				.img-wrapper {
					overflow: hidden;
					aspect-ratio: 4 / 4.5;   /* Làm hình cao hơn một chút, đẹp cho skincare */
					background: #fafaf8;
				}

				.product-img {
					width: 100%;
					height: 100%;
					object-fit: cover;
					transition: transform 0.8s ease;
				}

				.product-card:hover .product-img {
					transform: scale(1.09);
				}

				.card-body {
					padding: 28px 24px 32px;
					display: flex;
					flex-direction: column;
					flex: 1;
				}

				.product-name {
					font-family: 'Playfair Display', serif;
					font-size: 1.5rem;
					font-weight: 500;
					line-height: 1.25;
					color: #111;
					margin: 0 0 10px 0;
				}

				.product-price {
					font-family: 'Inter', sans-serif;
					font-size: 1.55rem;
					font-weight: 600;
					color: #111;
					margin-bottom: 24px;
				}

				.add-to-cart-btn {
					margin-top: auto;
					font-family: 'Inter', sans-serif;
					font-size: 0.95rem;
					font-weight: 500;
					letter-spacing: 0.1em;
					text-transform: uppercase;
					background: #111;
					color: white;
					border: none;
					border-radius: 6px;
					padding: 16px 24px;
					width: 100%;
					cursor: pointer;
					display: flex;
					align-items: center;
					justify-content: center;
					gap: 10px;
					transition: all 0.3s ease;
				}

				.add-to-cart-btn:hover {
					background: #d4af37;
					color: #111;
				}

				.add-to-cart-btn svg {
					width: 19px;
					height: 19px;
				}

				/* Responsive */
				@media (max-width: 768px) {
					.product-card .product-name { font-size: 1.35rem; }
					.product-card .product-price { font-size: 1.4rem; }
					.card-body { padding: 24px 20px 28px; }
				}
			`}</style>

			<Link to={`/product/${product._id}`} className="product-card group">
				{/* Image */}
				<div className="img-wrapper">
					<img
						src={product.image}
						alt={product.name}
						className="product-img"
					/>
				</div>

				{/* Content */}
				<div className="card-body">
					<h3 className="product-name">{product.name}</h3>
					<p className="product-price">${Number(product.price).toFixed(2)}</p>

					<button
						onClick={handleAddToCart}
						className="add-to-cart-btn"
					>
						<ShoppingCart />
						Add to Cart
					</button>
				</div>
			</Link>
		</>
	);
};

export default ProductCard;