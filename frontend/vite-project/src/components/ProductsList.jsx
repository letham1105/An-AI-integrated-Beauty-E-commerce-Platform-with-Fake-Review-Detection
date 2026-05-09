import { useState } from "react";
import { motion } from "framer-motion";
import { Trash, Star, Edit3, CheckSquare } from "lucide-react";
import { useProductStore } from "../stores/useProductStore";

const ProductsList = () => {
	const {
		deleteProduct,
		toggleFeaturedProduct,
		editProduct,
		products,
		selectedProducts,
		toggleProductSelection,
		selectAllProducts,
		clearSelectedProducts,
		deleteSelectedProducts,
	} = useProductStore();

	const [editingProductId, setEditingProductId] = useState(null);
	const [formData, setFormData] = useState({
		name: "",
		price: "",
		category: "",
	});

	const handleEditClick = (product) => {
		setEditingProductId(product._id);

		setFormData({
			name: product.name,
			price: product.price,
			category: product.category,
		});
	};

	const handleFormChange = (e) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSaveClick = async () => {
		await editProduct(editingProductId, formData);
		setEditingProductId(null);
	};

	const isAllSelected =
		products.length > 0 &&
		selectedProducts.length === products.length;

	return (
		<div
			style={{
				background: "#fafaf8",
				minHeight: "100vh",
				padding: "60px 20px",
			}}
		>
			<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display&family=Inter&display=swap');
      `}</style>

			<motion.div
				className="max-w-6xl mx-auto bg-white border border-[#f0ece4] shadow-sm"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
			>
				{/* Header */}
				<div className="px-8 py-6 border-b border-[#f0ece4]">
					<p className="text-[20px] tracking-[0.05em] uppercase text-[#d4af37] mb-2">
						Manage Products
					</p>
				</div>

				{/* Bulk Action Bar */}
				<div className="px-8 py-4 border-b border-[#f0ece4] flex items-center justify-between bg-[#fcfbf8]">
					<div className="flex items-center gap-5">
						<button
							onClick={() => {
								if (isAllSelected) {
									clearSelectedProducts();
								} else {
									selectAllProducts();
								}
							}}
							className="flex items-center gap-2 text-sm text-[#666] hover:text-[#d4af37] transition"
						>
							<CheckSquare className="w-4 h-4" />

							{isAllSelected ? "Unselect All" : "Select All"}
						</button>

						{selectedProducts.length > 0 && (
							<p className="text-sm text-[#999] tracking-wide">
								{selectedProducts.length} selected
							</p>
						)}
					</div>

					<button
						onClick={deleteSelectedProducts}
						disabled={selectedProducts.length === 0}
						className={`flex items-center gap-2 px-5 py-2 text-sm border transition
							${
								selectedProducts.length > 0
									? "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
									: "border-gray-200 text-gray-300 cursor-not-allowed"
							}
						`}
					>
						<Trash className="w-4 h-4" />
						Delete Selected
					</button>
				</div>

				{/* Table */}
				<div className="overflow-x-auto">
					<table className="min-w-full text-sm font-[Inter]">
						<thead>
							<tr className="text-left text-[14px] uppercase tracking-widest text-[#999] border-b border-[#f0ece4]">
								<th className="px-6 py-4">
									<input
										type="checkbox"
										checked={isAllSelected}
										onChange={() => {
											if (isAllSelected) {
												clearSelectedProducts();
											} else {
												selectAllProducts();
											}
										}}
										className="accent-[#d4af37] w-4 h-4"
									/>
								</th>

								<th className="px-6 py-4">Product</th>
								<th className="px-6 py-4">Price</th>
								<th className="px-6 py-4">Category</th>
								<th className="px-6 py-4">Featured</th>
								<th className="px-6 py-4">Actions</th>
							</tr>
						</thead>

						<tbody>
							{products?.map((product) => (
								<tr
									key={product._id}
									className={`border-b border-[#f0ece4] transition
										${
											selectedProducts.includes(product._id)
												? "bg-[#f8f4ea]"
												: "hover:bg-[#fafaf8]"
										}
									`}
								>
									{editingProductId === product._id ? (
										<>
											<td className="px-6 py-4"></td>

											<td className="px-6 py-4">
												<input
													name="name"
													value={formData.name}
													onChange={handleFormChange}
													className="w-full border border-[#ede8df] px-3 py-2 bg-[#fafaf8] focus:border-[#d4af37] outline-none"
												/>
											</td>

											<td className="px-6 py-4">
												<input
													type="number"
													name="price"
													value={formData.price}
													onChange={handleFormChange}
													className="w-full border border-[#ede8df] px-3 py-2 bg-[#fafaf8] focus:border-[#d4af37] outline-none"
												/>
											</td>

											<td className="px-6 py-4">
												<input
													name="category"
													value={formData.category}
													onChange={handleFormChange}
													className="w-full border border-[#ede8df] px-3 py-2 bg-[#fafaf8] focus:border-[#d4af37] outline-none"
												/>
											</td>

											<td colSpan={2} className="px-6 py-4">
												<button
													onClick={handleSaveClick}
													className="mr-4 text-[#d4af37] hover:underline"
												>
													Save
												</button>

												<button
													onClick={() => setEditingProductId(null)}
													className="text-gray-500 hover:underline"
												>
													Cancel
												</button>
											</td>
										</>
									) : (
										<>
											<td className="px-6 py-4">
												<input
													type="checkbox"
													checked={selectedProducts.includes(
														product._id
													)}
													onChange={() =>
														toggleProductSelection(product._id)
													}
													className="accent-[#d4af37] w-4 h-4"
												/>
											</td>

											<td className="px-6 py-4">
												<div className="flex items-center gap-4">
													<img
														src={product.image}
														className="w-12 h-12 object-cover border border-[#f0ece4]"
													/>

													<span className="font-[Playfair_Display] text-[#111]">
														{product.name}
													</span>
												</div>
											</td>

											<td className="px-6 py-4 text-[#555]">
												${product.price.toFixed(2)}
											</td>

											<td className="px-6 py-4 text-[#777]">
												{product.category}
											</td>

											<td className="px-6 py-4">
												<button
													onClick={() =>
														toggleFeaturedProduct(product._id)
													}
													className={`p-2 border transition ${
														product.isFeatured
															? "bg-[#d4af37] text-white border-[#d4af37]"
															: "border-[#e8e2d9] text-[#999] hover:border-[#d4af37] hover:text-[#d4af37]"
													}`}
												>
													<Star className="w-4 h-4" />
												</button>
											</td>

											<td className="px-6 py-4 flex gap-4">
												<button
													onClick={() => handleEditClick(product)}
													className="text-[#999] hover:text-[#d4af37]"
												>
													<Edit3 className="w-4 h-4" />
												</button>

												<button
													onClick={() =>
														deleteProduct(product._id)
													}
													className="text-[#999] hover:text-red-500"
												>
													<Trash className="w-4 h-4" />
												</button>
											</td>
										</>
									)}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</motion.div>
		</div>
	);
};

export default ProductsList;