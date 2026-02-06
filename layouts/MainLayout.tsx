import { Outlet } from "react-router-dom";
import FloatingCart from "@/components/FloatingCart";
import Navbar from "@/components/Navbar";

export default function MainLayout() {
	return (
		<div className="min-h-screen w-full bg-[#38B6FF] relative">
			{/* GLOBAL NAVBAR */}
			<Navbar />

			{/* Page content */}
			<main className="">
				<Outlet />
			</main>

			{/* GLOBAL shopping cart (ALL pages) */}
			<FloatingCart />
		</div>
	);
}
