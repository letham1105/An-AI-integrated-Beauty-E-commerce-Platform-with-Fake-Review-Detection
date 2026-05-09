import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "../lib/axios";
import { Users, Package, ShoppingCart, DollarSign } from "lucide-react";
import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ResponsiveContainer,
} from "recharts";

const AnalyticsTab = () => {
	const [analyticsData, setAnalyticsData] = useState({
		users: 0,
		products: 0,
		totalSales: 0,
		totalRevenue: 0,
	});
	const [isLoading, setIsLoading] = useState(true);
	const [dailySalesData, setDailySalesData] = useState([]);

	useEffect(() => {
		const fetchAnalyticsData = async () => {
			try {
				const response = await axios.get("/analytics");
				setAnalyticsData(response.data.analyticsData);
				setDailySalesData(response.data.dailySalesData);
			} catch (error) {
				console.error("Error fetching analytics data:", error);
			} finally {
				setIsLoading(false);
			}
		};

		fetchAnalyticsData();
	}, []);

	if (isLoading) {
		return <div className="text-center py-20 text-gray-500">Loading...</div>;
	}

	return (
		<div style={{ background: "#fafaf8", minHeight: "100vh", padding: "60px 20px" }}>
			<style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display&family=Inter&display=swap');
      `}</style>

			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<div className="mb-10">
					<p className="text-[20px] tracking-[0.05em] uppercase text-[#d4af37] mb-2 font-[Inter] ">
						Analytics Overview
					</p>
				</div>

				{/* Cards */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
					<AnalyticsCard title="Total Users" value={analyticsData.users.toLocaleString()} icon={Users} />
					<AnalyticsCard title="Total Products" value={analyticsData.products.toLocaleString()} icon={Package} />
					<AnalyticsCard title="Total Sales" value={analyticsData.totalSales.toLocaleString()} icon={ShoppingCart} />
					<AnalyticsCard title="Total Revenue" value={`$${analyticsData.totalRevenue.toLocaleString()}`} icon={DollarSign} />
				</div>

				{/* Chart */}
				<motion.div
					className="bg-white border border-[#f0ece4] p-8"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
				>
					<h3 className="font-[Playfair_Display] text-xl text-[#111] mb-6">
						Sales & Revenue
					</h3>

					<ResponsiveContainer width="100%" height={400}>
						<LineChart data={dailySalesData}>
							<CartesianGrid stroke="#eee" strokeDasharray="3 3" />
							<XAxis dataKey="name" stroke="#999" />
							<YAxis yAxisId="left" stroke="#999" />
							<YAxis yAxisId="right" orientation="right" stroke="#999" />
							<Tooltip />
							<Legend />

							<Line
								yAxisId="left"
								type="monotone"
								dataKey="sales"
								stroke="#d4af37"
								strokeWidth={2}
								name="Sales"
							/>

							<Line
								yAxisId="right"
								type="monotone"
								dataKey="revenue"
								stroke="#111"
								strokeWidth={2}
								name="Revenue"
							/>
						</LineChart>
					</ResponsiveContainer>
				</motion.div>
			</div>
		</div>
	);
};

export default AnalyticsTab;

const AnalyticsCard = ({ title, value, icon: Icon }) => (
	<motion.div
		className="bg-white border border-[#f0ece4] p-6 relative hover:shadow-md transition"
		initial={{ opacity: 0, y: 20 }}
		animate={{ opacity: 1, y: 0 }}
	>
		<div className="flex justify-between items-center">
			<div>
				<p className="text-xs uppercase tracking-widest text-[#999] mb-2 font-[Inter]">
					{title}
				</p>
				<h3 className="text-2xl font-[Playfair_Display] text-[#111]">
					{value}
				</h3>
			</div>

			<div className="text-[#d4af37]">
				<Icon className="w-6 h-6" />
			</div>
		</div>
	</motion.div>
);