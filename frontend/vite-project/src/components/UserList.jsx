import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Edit3, Trash } from "lucide-react";
import axios from "../lib/axios";
import { toast } from "react-hot-toast";

const UserList = () => {
	const [users, setUsers] = useState([]);
	const [editingUserId, setEditingUserId] = useState(null);
	const [formData, setFormData] = useState({ name: "", email: "" });

	const fetchUsers = async () => {
		try {
			const response = await axios.get("/user");
			setUsers(response.data);
		} catch {
			toast.error("Failed to fetch users.");
		}
	};

	useEffect(() => {
		fetchUsers();
	}, []);

	const handleEditClick = (user) => {
		setEditingUserId(user._id);
		setFormData({ name: user.name, email: user.email });
	};

	const handleFormChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSaveClick = async () => {
		try {
			await axios.put(`/user/${editingUserId}`, formData);
			toast.success("User updated successfully.");
			setEditingUserId(null);
			fetchUsers();
		} catch {
			toast.error("Failed to update user.");
		}
	};

	const handleDeleteClick = async (userId) => {
		if (!window.confirm("Are you sure you want to delete this user?")) return;

		try {
			await axios.delete(`/user/${userId}`);
			toast.success("User deleted successfully.");
			fetchUsers();
		} catch {
			toast.error("Failed to delete user.");
		}
	};

	return (
		<div style={{ background: "#fafaf8", minHeight: "100vh", padding: "60px 20px" }}>
			<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display&family=Inter&display=swap');
      `}</style>

			<motion.div
				className="max-w-5xl mx-auto bg-white border border-[#f0ece4] shadow-sm"
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
			>
				{/* Header */}
				<div className="px-8 py-6 border-b border-[#f0ece4]">
					<p className="text-[20px] tracking-[0.05em] uppercase text-[#d4af37] mb-2 font-[Inter]">
						User Management
					</p>
				</div>

				{/* Table */}
				<div className="overflow-x-auto">
					<table className="min-w-full text-sm font-[Inter]">
						<thead>
							<tr className="text-left text-[11px] uppercase tracking-widest text-[#999] border-b border-[#f0ece4]">
								<th className="px-6 py-4">Name</th>
								<th className="px-6 py-4">Email</th>
								<th className="px-6 py-4">Actions</th>
							</tr>
						</thead>

						<tbody>
							{users.map((user) => (
								<tr
									key={user._id}
									className="border-b border-[#f0ece4] hover:bg-[#fafaf8] transition"
								>
									{editingUserId === user._id ? (
										<>
											<td className="px-6 py-4">
												<input
													type="text"
													name="name"
													value={formData.name}
													onChange={handleFormChange}
													className="w-full border border-[#ede8df] px-3 py-2 bg-[#fafaf8] focus:border-[#d4af37] outline-none"
												/>
											</td>

											<td className="px-6 py-4">
												<input
													type="email"
													name="email"
													value={formData.email}
													onChange={handleFormChange}
													className="w-full border border-[#ede8df] px-3 py-2 bg-[#fafaf8] focus:border-[#d4af37] outline-none"
												/>
											</td>

											<td className="px-6 py-4">
												<button
													onClick={handleSaveClick}
													className="mr-4 text-[#d4af37] hover:underline"
												>
													Save
												</button>
												<button
													onClick={() => setEditingUserId(null)}
													className="text-gray-500 hover:underline"
												>
													Cancel
												</button>
											</td>
										</>
									) : (
										<>
											<td className="px-6 py-4 text-[#111] font-[Playfair_Display]">
												{user.name}
											</td>

											<td className="px-6 py-4 text-[#555]">
												{user.email}
											</td>

											<td className="px-6 py-4 flex gap-4">
												<button
													onClick={() => handleEditClick(user)}
													className="text-[#999] hover:text-[#d4af37]"
												>
													<Edit3 className="w-4 h-4" />
												</button>

												<button
													onClick={() => handleDeleteClick(user._id)}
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

export default UserList;