import React, { useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
	Droplets,
	Leaf,
	Truck,
	Users,
	Target,
	Globe,
	Award,
	Heart,
	Clock,
	Shield,
	Sparkles,
	Zap,
} from "lucide-react";
import { WaveBackground } from "./WaveBackground";
import { Canvas } from "@react-three/fiber";
import Bubble from "@/pages/Bubble";
import { Environment } from "@react-three/drei";
import WaterCanvas from "@/pages/WaterCanvas";

// Color palette
const colors = {
	skyBlue: "#38B6FF",
	brightBlue: "#0AA5FF",
	oceanBlue: "#009BF0",
	deepAqua: "#008EE0",
	strongBlue: "#0081CE",
	deepSeaBlue: "#0067A3",
};

// Reusable animation component
const AnimatedSection = ({ children, delay = 0 }) => {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, amount: 0.3 });
	const controls = useAnimation();

	useEffect(() => {
		if (isInView) {
			controls.start("visible");
		}
	}, [isInView, controls]);

	return (
		<motion.div
			ref={ref}
			initial="hidden"
			animate={controls}
			variants={{
				hidden: { opacity: 0, y: 50 },
				visible: {
					opacity: 1,
					y: 0,
					transition: {
						duration: 0.8,
						delay: delay,
						ease: [0.22, 1, 0.36, 1],
					},
				},
			}}
		>
			{children}
		</motion.div>
	);
};

const AboutPage = () => {
	// Stats data
	const stats = [
		{
			number: "10M+",
			label: "Bottles Saved",
			icon: Droplets,
			color: colors.skyBlue,
		},
		{
			number: "500+",
			label: "Cities Served",
			icon: Truck,
			color: colors.brightBlue,
		},
		{
			number: "50K+",
			label: "Happy Customers",
			icon: Users,
			color: colors.oceanBlue,
		},
		{
			number: "95%",
			label: "Less Plastic",
			icon: Leaf,
			color: colors.deepAqua,
		},
	];

	// Values data
	const values = [
		{
			icon: Target,
			title: "Our Mission",
			description:
				"To provide premium hydration while eliminating plastic waste from our planet.",
			color: colors.deepSeaBlue,
		},
		{
			icon: Globe,
			title: "Sustainability",
			description:
				"Every carton saves 3 plastic bottles from entering our oceans.",
			color: colors.strongBlue,
		},
		{
			icon: Heart,
			title: "Health First",
			description:
				"Mineral-enriched water for optimal health and wellness.",
			color: colors.oceanBlue,
		},
		{
			icon: Shield,
			title: "Quality",
			description:
				"Highest purity standards with essential minerals preserved.",
			color: colors.brightBlue,
		},
	];

	// Timeline data
	const timeline = [
		{
			year: "2020",
			event: "Impact Water founded with a vision for sustainable hydration",
		},
		{
			year: "2021",
			event: "Launched first paper-based water carton in India",
		},
		{ year: "2022", event: "Expanded to 50+ cities across the country" },
		{
			year: "2023",
			event: "Saved over 10 million plastic bottles from landfills",
		},
		{
			year: "2024",
			event: 'Awarded "Most Sustainable Brand" by Green Earth Foundation',
		},
	];

	return (
		<div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
			{/* Hero Section */}
			<section className="relative py-20 overflow-hidden">
				{/* 3D Wave Layer */}
				<WaveBackground />

				{/* <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-300/5" />
				<div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
				<div className="absolute top-0 right-0 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
				<div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" /> */}

				<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<AnimatedSection>
						<div className="text-center">
							<motion.h1
								className="text-5xl md:text-7xl font-bold mb-6"
								style={{ color: colors.deepSeaBlue }}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.8 }}
							>
								Making Waves in
								<span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
									Sustainable Hydration
								</span>
							</motion.h1>
							<p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12">
								We're not just selling water. We're
								revolutionizing hydration with purpose, passion,
								and planet-first principles.
							</p>
						</div>
					</AnimatedSection>
				</div>
			</section>

			{/* 3D Background Layer */}
			{/* <div className="absolute inset-0 pointer-events-none">
				<Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
					<ambientLight intensity={1.5} />
					<pointLight position={[10, 10, 10]} />

					{Array.from({ length: 20 }).map((_, i) => (
						<Bubble
							key={i}
							speed={0.01 + Math.random() * 0.02}
							x={(Math.random() - 0.5) * 10}
							z={(Math.random() - 0.5) * 5}
							size={0.1 + Math.random() * 0.3}
						/>
					))}

					<Environment preset="city" />
				</Canvas>
			</div> */}
			{/* Water background */}
			<div className="absolute inset-0 pointer-events-none">
				<WaterCanvas />
			</div>

			{/* Story Section */}
			<section className="py-20">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-12 items-center">
						<AnimatedSection>
							<div className="relative">
								<div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
									<img
										src="https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
										alt="Impact Water Production"
										className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />
								</div>
								<div className="absolute -bottom-6 -right-6 w-64 h-64 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-3xl -z-10" />
							</div>
						</AnimatedSection>

						<AnimatedSection delay={0.2}>
							<div>
								<div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold mb-6">
									<Sparkles className="w-4 h-4 mr-2" />
									Our Story
								</div>
								<h2
									className="text-4xl md:text-5xl font-bold mb-6"
									style={{ color: colors.deepSeaBlue }}
								>
									Born from a Single Drop of Inspiration
								</h2>
								<p className="text-gray-600 text-lg mb-6">
									In 2020, our founders witnessed firsthand
									the devastating impact of plastic pollution
									on our oceans. What started as a simple
									idea—water without plastic—has grown into
									India's leading sustainable hydration brand.
								</p>
								<p className="text-gray-600 text-lg mb-8">
									Today, Impact Water stands as a testament to
									what's possible when innovation meets
									environmental consciousness. Every carton we
									produce is a step toward a cleaner,
									healthier planet.
								</p>
								<div className="flex items-center space-x-4">
									<div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
										<Award className="w-6 h-6 text-white" />
									</div>
									<div>
										<p
											className="font-semibold"
											style={{
												color: colors.deepSeaBlue,
											}}
										>
											Award-Winning Sustainability
										</p>
										<p className="text-gray-600">
											Recognized globally for
											environmental innovation
										</p>
									</div>
								</div>
							</div>
						</AnimatedSection>
					</div>
				</div>
			</section>

			{/* Stats Section */}
			<section className="py-20 bg-gradient-to-r from-blue-50 to-cyan-50">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<AnimatedSection>
						<div className="text-center mb-16">
							<h2
								className="text-4xl md:text-5xl font-bold mb-6"
								style={{ color: colors.deepSeaBlue }}
							>
								Impact by Numbers
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Measuring success not just in sales, but in
								smiles and saved marine life
							</p>
						</div>
					</AnimatedSection>

					<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
						{stats.map((stat, index) => (
							<AnimatedSection key={index} delay={index * 0.1}>
								<motion.div
									className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
									whileHover={{ y: -10, scale: 1.05 }}
									transition={{
										type: "spring",
										stiffness: 300,
									}}
								>
									<div
										className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4"
										style={{
											backgroundColor: `${stat.color}20`,
										}}
									>
										<stat.icon
											className="w-8 h-8"
											style={{ color: stat.color }}
										/>
									</div>
									<motion.p
										className="text-4xl font-bold mb-2"
										style={{ color: stat.color }}
										initial={{ scale: 0 }}
										whileInView={{ scale: 1 }}
										transition={{
											delay: 0.2 + index * 0.1,
										}}
									>
										{stat.number}
									</motion.p>
									<p className="text-gray-600 font-medium">
										{stat.label}
									</p>
								</motion.div>
							</AnimatedSection>
						))}
					</div>
				</div>
			</section>

			{/* Values Section */}
			<section className="py-20">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<AnimatedSection>
						<div className="text-center mb-16">
							<h2
								className="text-4xl md:text-5xl font-bold mb-6"
								style={{ color: colors.deepSeaBlue }}
							>
								Our Core Values
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								The principles that guide every decision we make
							</p>
						</div>
					</AnimatedSection>

					<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
						{values.map((value, index) => (
							<AnimatedSection key={index} delay={index * 0.1}>
								<motion.div
									className="group p-8 rounded-3xl border-2 border-transparent hover:border-blue-200 transition-all duration-300 bg-white hover:shadow-2xl"
									whileHover={{ y: -8 }}
								>
									<div
										className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
										style={{
											backgroundColor: `${value.color}20`,
										}}
									>
										<value.icon
											className="w-7 h-7"
											style={{ color: value.color }}
										/>
									</div>
									<h3
										className="text-xl font-bold mb-4"
										style={{ color: value.color }}
									>
										{value.title}
									</h3>
									<p className="text-gray-600">
										{value.description}
									</p>
								</motion.div>
							</AnimatedSection>
						))}
					</div>
				</div>
			</section>

			{/* Timeline Section */}
			<section className="py-20 bg-gradient-to-b from-white to-blue-50">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<AnimatedSection>
						<div className="text-center mb-16">
							<h2
								className="text-4xl md:text-5xl font-bold mb-6"
								style={{ color: colors.deepSeaBlue }}
							>
								Our Journey
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								From a simple idea to a nationwide movement
							</p>
						</div>
					</AnimatedSection>

					<div className="relative">
						{/* Vertical line */}
						<div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 to-cyan-400" />

						{/* Timeline items */}
						<div className="space-y-12">
							{timeline.map((item, index) => (
								<AnimatedSection
									key={index}
									delay={index * 0.2}
								>
									<div
										className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
									>
										<div
											className={`w-1/2 ${index % 2 === 0 ? "pr-12 text-right" : "pl-12"}`}
										>
											<motion.div
												className="inline-block p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
												initial={{
													x:
														index % 2 === 0
															? -50
															: 50,
													opacity: 0,
												}}
												whileInView={{
													x: 0,
													opacity: 1,
												}}
												transition={{ duration: 0.6 }}
											>
												<div
													className="text-2xl font-bold mb-2"
													style={{
														color: colors.deepSeaBlue,
													}}
												>
													{item.year}
												</div>
												<p className="text-gray-600">
													{item.event}
												</p>
											</motion.div>
										</div>

										{/* Circle */}
										<div className="relative z-10">
											<motion.div
												className="w-8 h-8 rounded-full bg-white border-4"
												style={{
													borderColor:
														colors.deepSeaBlue,
												}}
												initial={{ scale: 0 }}
												whileInView={{ scale: 1 }}
												transition={{
													delay: 0.3 + index * 0.1,
												}}
											/>
											<motion.div
												className="absolute inset-0 rounded-full bg-blue-500"
												animate={{ scale: [1, 1.5, 1] }}
												transition={{
													duration: 2,
													repeat: Infinity,
												}}
												style={{ opacity: 0.3 }}
											/>
										</div>

										<div className="w-1/2" />
									</div>
								</AnimatedSection>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* Team Section */}
			<section className="py-20">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<AnimatedSection>
						<div className="text-center mb-16">
							<h2
								className="text-4xl md:text-5xl font-bold mb-6"
								style={{ color: colors.deepSeaBlue }}
							>
								Meet Our Ocean Warriors
							</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								The passionate team behind every drop of Impact
								Water
							</p>
						</div>
					</AnimatedSection>

					<div className="grid md:grid-cols-3 gap-8">
						{[
							{
								name: "Rahul Sharma",
								role: "Founder & CEO",
								image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
								quote: "Every carton tells a story of change.",
							},
							{
								name: "Priya Patel",
								role: "Sustainability Director",
								image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w-800&q=80",
								quote: "Turning plastic problems into paper solutions.",
							},
							{
								name: "Arjun Mehta",
								role: "Innovation Head",
								image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w-800&q=80",
								quote: "Engineering a cleaner tomorrow, today.",
							},
						].map((member, index) => (
							<AnimatedSection key={index} delay={index * 0.1}>
								<motion.div
									className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-white to-blue-50 shadow-xl hover:shadow-2xl transition-shadow"
									whileHover={{ y: -10 }}
								>
									<div className="relative h-80 overflow-hidden">
										<img
											src={member.image}
											alt={member.name}
											className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
										/>
										<div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent" />
									</div>
									<div className="p-8">
										<h3
											className="text-2xl font-bold mb-2"
											style={{
												color: colors.deepSeaBlue,
											}}
										>
											{member.name}
										</h3>
										<p className="text-blue-600 font-medium mb-4">
											{member.role}
										</p>
										<p className="text-gray-600 italic">
											"{member.quote}"
										</p>
									</div>
									<div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
										<Zap className="w-6 h-6 text-white" />
									</div>
								</motion.div>
							</AnimatedSection>
						))}
					</div>
				</div>
			</section>

			{/* CTA Section */}
			<section className="py-20 relative overflow-hidden">
				<div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500" />
				<div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl" />
				<div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl" />

				<div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<AnimatedSection>
						<motion.div
							initial={{ scale: 0 }}
							whileInView={{ scale: 1 }}
							transition={{ type: "spring", stiffness: 200 }}
							className="w-24 h-24 mx-auto mb-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm"
						>
							<Droplets className="w-12 h-12 text-white" />
						</motion.div>

						<h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
							Join Our Wave of Change
						</h2>
						<p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
							Every sip of Impact Water supports a cleaner,
							healthier planet. Be part of the solution.
						</p>

						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<motion.button
								className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-colors"
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								Shop Sustainable Water
							</motion.button>
							<motion.button
								className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors"
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
							>
								Partner With Us
							</motion.button>
						</div>
					</AnimatedSection>
				</div>
			</section>

			{/* Add CSS for blob animation */}
			<style jsx>{`
				@keyframes blob {
					0% {
						transform: translate(0px, 0px) scale(1);
					}
					33% {
						transform: translate(30px, -50px) scale(1.1);
					}
					66% {
						transform: translate(-20px, 20px) scale(0.9);
					}
					100% {
						transform: translate(0px, 0px) scale(1);
					}
				}
				.animate-blob {
					animation: blob 7s infinite;
				}
				.animation-delay-2000 {
					animation-delay: 2s;
				}
				.animation-delay-4000 {
					animation-delay: 4s;
				}
			`}</style>
		</div>
	);
};

export default AboutPage;
