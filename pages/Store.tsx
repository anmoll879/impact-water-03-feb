import React, { useState, useEffect, useRef, useMemo } from "react";
import {
	ShoppingCart,
	ChevronLeft,
	ChevronRight,
	Droplets,
	Recycle,
	Truck,
	Shield,
	Leaf,
} from "lucide-react";
import Img1 from "../assests/Fridge.JPG";
import Img2 from "../assests/BottleAndOranges.jpg";
import Img3 from "../assests/BottleAndOrange.jpg";
import Img4 from "../assests/WhyChooseUsOverGlass.JPG";
import Img5 from "../assests/WhyChooseUsOverPlastic.JPG";
import Img6 from "../assests/CreateYourImpact.JPG";
import Img7 from "../assests/BottleAndGrass.png";
import Img8 from "../assests/BottleAndWomen.png";
import Img9 from "../assests/BottleAndWater.png";
import Img10 from "../assests/BottleAndSwimmingPool.png";
import Img11 from "../assests/ProductImage.png";
import BgImg1 from "../assests/BgImg1.png";
import { useNavigate } from "react-router-dom";
import { ProductCarousel } from "@/components/ProductCarousel";
import ImgProduct from "../assests/ProductImage.png";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import Bubble from "./Bubble";
import WaterCanvas from "./WaterCanvas";
import  { CSSProperties } from "react";
import ProductImage from "../assests/ProductImage.png";
import ProductImage2 from "../assests/ProductSide2.png";
import ProductImage3 from "../assests/ProductSide3.png";
import ProductImage4 from "../assests/ProductSide4.png";

const imgStyle: CSSProperties = {
	width: "100%",
	height: "100%",
	objectFit: "cover",
	borderRadius: "12px"
};

const faceStyle = (rotateY: number): CSSProperties => ({
	position: "absolute",
	width: "220px",
	height: "220px",
	transform: `rotateY${rotateY}deg translateZ(110px)`
})

// Color palette
const colors = {
	skyBlue: "#38B6FF",
	brightBlue: "#0AA5FF",
	oceanBlue: "#009BF0",
	deepAqua: "#008EE0",
	strongBlue: "#0081CE",
	deepSeaBlue: "#0067A3",
};

// Main Product Page Component
const Store = () => {
	const [scrollProgress, setScrollProgress] = useState(0);
	const [currentStage, setCurrentStage] = useState(0);
	const [animationComplete, setAnimationComplete] = useState(false);
	const containerRef = useRef(null);
	const navigate = useNavigate();

	const productImages = [
		Img1,
		Img2,
		Img3,
		Img4,
		Img5,
		Img6,
		Img7,
		Img8,
		Img9,
		Img10,
	];

	const getIntroTextStyle = () => {
		const end = 0.2;
		const progress = Math.min(scrollProgress / end, 1);

		return {
			opacity: progress >= 1 ? 0 : 1,
			transform: `translateY(${progress * 40}px)`,
			width: progress >= 1 ? "0%" : "65%",
			maxWidth: "720px",
			overflow: "hidden",
			transition:
				"transform 0.3s ease, width 0.3s ease, opacity 0.2s ease",
		};
	};

	const isIntroGone = scrollProgress > 0.22;

	const featuredProducts = [
		{ title: "Pack of 12", price: "₹834.00", image: ImgProduct },
		{ title: "Pack of 6", price: "₹534.00", image: ImgProduct },
		{ title: "Pack of 24", price: "₹1,434.00", image: ImgProduct },
		{ title: "Pack of 18", price: "₹1,134.00", image: ImgProduct },
		{ title: "Pack of 30", price: "₹1,734.00", image: ImgProduct },
		{ title: "Pack of 36", price: "₹2,034.00", image: ImgProduct },
	];

	useEffect(() => {
		const handleScroll = () => {
			if (!containerRef.current) return;

			const container = containerRef.current;
			const rect = container.getBoundingClientRect();
			const windowHeight = window.innerHeight;

			const visibleTop = Math.max(0, windowHeight - rect.top);
			const totalHeight = rect.height;
			const progress = Math.min(1, Math.max(0, visibleTop / totalHeight));

			setScrollProgress(progress);

			const stage = Math.min(
				Math.floor(progress / 0.14),
				productImages.length - 1,
			);
			setCurrentStage(stage);

			if (progress > 0.98) {
				setAnimationComplete(true);
			} else if (progress < 0.95) {
				setAnimationComplete(false);
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();

		return () => window.removeEventListener("scroll", handleScroll);
	}, [productImages.length]);

	const getImageStyle = (index) => {
		if (index > currentStage) {
			return {
				opacity: 0,
				transform: "scale(0.6)",
				zIndex: 0,
			};
		}

		const relativeStage = currentStage - index;
		const stageProgress = (scrollProgress - index * 0.14) / 0.14;
		const clampedProgress = Math.max(0, Math.min(1, stageProgress));

		if (relativeStage === 0) {
			const scale = 1 + clampedProgress * 0.1;
			const translateZ = clampedProgress * 20;

			return {
				opacity: 1,
				transform: `scale(${scale}) translateZ(${translateZ}px)`,
				zIndex: 20,
				filter: "none",
			};
		}

		if (relativeStage === 1) {
			const isLeft = index % 2 === 0;
			const slideAmount = 55 + clampedProgress * 20;
			const opacity = Math.min(1, clampedProgress * 2.5);
			const scale = 0.7 + clampedProgress * 0.15;

			return {
				opacity: opacity,
				transform: `translateX(${isLeft ? -slideAmount : slideAmount}%) scale(${scale})`,
				zIndex: 15,
				filter: "blur(0.6px)",
			};
		}

		if (relativeStage === 2) {
			const isLeft = index % 2 === 0;
			const opacity = 0.6 - clampedProgress * 0.3;

			return {
				opacity: Math.max(0, opacity),
				transform: `translateX(${isLeft ? -80 : 80}%) scale(0.6)`,
				zIndex: 10,
			};
		}

		const direction = index % 2 === 0 ? -1 : 1;
		const distance = 90 + (relativeStage - 2) * 25;
		const opacity = Math.max(0, 0.4 - relativeStage * 0.15);

		return {
			opacity: opacity,
			transform: `translateX(${direction * distance}%) scale(0.5)`,
			zIndex: 8 - relativeStage,
		};
	};

	const containerHeight = `${productImages.length * 120}vh`;

	const getImageWrapperStyle = () => {
		const start = 0.18;
		const end = 0.28;

		const progress = Math.min(
			1,
			Math.max(0, (scrollProgress - start) / (end - start)),
		);

		return {
			transform: `scale(${0.92 + progress * 0.08})`,
			transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
		};
	};

	const cubeRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let angle = 0;
		const animate = () => {
			angle += 0.03;
			if (cubeRef.current) {
				cubeRef.current.style.transform = `rotateY(${angle}deg) rotateX(10deg)`;
			}
			requestAnimationFrame(animate);
		}
		animate();
	}, []);


	return (
		<div className="min-h-screen relative">
			<style>{`
				@keyframes text3dFloat {
					0% {
						transform: perspective(1000px) rotateX(0deg) rotateY(-5deg) translateZ(0px);
						opacity: 0.8;
					}
					50% {
						transform: perspective(1000px) rotateX(2deg) rotateY(5deg) translateZ(15px);
						opacity: 1;
					}
					100% {
						transform: perspective(1000px) rotateX(0deg) rotateY(-5deg) translateZ(0px);
						opacity: 0.8;
					}
				}

				@keyframes text3dGlow {
					0% {
						text-shadow: 0 0 10px rgba(56, 182, 255, 0.3), 0 0 20px rgba(10, 165, 255, 0.2);
					}
					50% {
						text-shadow: 0 0 20px rgba(56, 182, 255, 0.6), 0 0 30px rgba(10, 165, 255, 0.4), 0 0 40px rgba(0, 155, 240, 0.2);
					}
					100% {
						text-shadow: 0 0 10px rgba(56, 182, 255, 0.3), 0 0 20px rgba(10, 165, 255, 0.2);
					}
				}

				.mission-3d-title {
					animation: text3dFloat 3s ease-in-out infinite, text3dGlow 3s ease-in-out infinite;
					transform-style: preserve-3d;
					will-change: transform, opacity;
				}

				.mission-3d-paragraph {
					animation: text3dFloat 3.5s ease-in-out infinite, text3dGlow 3.5s ease-in-out infinite;
					transform-style: preserve-3d;
					will-change: transform, opacity;
					background: linear-gradient(135deg, rgba(56, 182, 255, 0.05), rgba(10, 165, 255, 0.05));
					padding: 1rem;
					border-radius: 8px;
					border-left: 3px solid #38B6FF;
				}

				.mission-3d-paragraph:nth-child(2) {
					animation-delay: 0.3s;
				}

				.mission-3d-paragraph:nth-child(3) {
					animation-delay: 0.6s;
				}
			`}</style>
			<div className="relative z-10">
				{/* Animated Scroll Section */}
				<div
					ref={containerRef}
					className="relative"
					style={{ height: containerHeight }}
				>
					<div
						className="sticky top-0 h-screen flex items-center justify-center overflow-hidden"
						style={{
							background: `linear-gradient(135deg, ${colors.skyBlue}20 0%, ${colors.oceanBlue}20 50%, ${colors.deepSeaBlue}20 100%)`,
						}}
					>
						{/* 3D Background Layer */}
						<div className="absolute inset-0 pointer-events-none">
							<Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
								<ambientLight intensity={1.5} />
								<pointLight position={[10, 10, 10]} />

								{/* Generate multiple bubbles */}
								{Array.from({ length: 20 }).map((_, i) => (
									<Bubble
										key={i}
										speed={0.01 + Math.random() * 0.02}
										x={(Math.random() - 0.5) * 10}
										z={(Math.random() - 0.5) * 5}
										size={0.1 + Math.random() * 0.3}
									/>
								))}

								{/* Adds realistic reflections to the bubbles */}
								<Environment preset="city" />
							</Canvas>
						</div>

						<div
							className={`relative w-full max-w-6xl mx-auto px-4 h-[70vh]
								grid gap-12 transition-all duration-300 ${
									isIntroGone
										? "grid-cols-1 place-items-center"
										: "md:grid-cols-[1.35fr_1fr] items-center"
								}
							`}
						>
							{/* Intro Text */}
							<div
								className={`transition-all duration-300 ${
									isIntroGone
										? "absolute pointer-events-none"
										: "relative"
								}`}
								style={getIntroTextStyle()}
							>
								<h1
									className="text-4xl md:text-5xl font-extrabold mb-6"
									style={{ color: "#ffffff" }}
								>
									Sustainable Hydration,
									<br />
									Reimagined
								</h1>

								<p
									className="text-lg mb-6 max-w-md leading-relaxed"
									style={{ color: "rgba(255,255,255,0.95)" }}
								>
									Impact Water delivers premium
									mineral-enriched drinking water in
									eco-friendly cartons — reducing plastic
									waste with every sip.
								</p>

								<p
									className="text-md max-w-md"
									style={{ color: "rgba(255,255,255,0.8)" }}
								>
									Scroll to explore how we’re changing the way
									India hydrates 🌍
								</p>
							</div>

							{/* Image Stack */}
							<div
								className="relative w-full h-full flex items-center justify-center"
								style={getImageWrapperStyle()}
							>
								{productImages.map((image, index) => {
									const style = getImageStyle(index);

									return (
										<div
											key={index}
											className="absolute w-full max-w-sm transition-all duration-700 ease-in-out"
											style={{
												opacity: style.opacity,
												transform: style.transform,
												zIndex: style.zIndex,
												filter: style.filter || "none",
												willChange:
													"transform, opacity",
											}}
										>
											<div
												className="rounded-2xl shadow-2xl p-3 transition-shadow duration-300 border-2"
												style={{
													backgroundColor: "white",
													borderColor:
														colors.brightBlue,
												}}
											>
												<img
													src={image}
													alt={`Product ${index + 1}`}
													className="w-full h-auto object-contain rounded-xl"
													style={{
														maxHeight: "400px",
														transform:
															"translate3d(0,0,0)",
														backfaceVisibility:
															"hidden",
													}}
												/>
											</div>
										</div>
									);
								})}
							</div>
						</div>
					</div>
				</div>

				{/* About Us Section - appears after animation */}
				{animationComplete && (
					<section className="relative overflow-hidden">
						{/* 3D Background Layer */}
						<div className="absolute inset-0 pointer-events-none">
							<Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
								<ambientLight intensity={1.5} />
								<pointLight position={[10, 10, 10]} />

								{/* Generate multiple bubbles */}
								{Array.from({ length: 20 }).map((_, i) => (
									<Bubble
										key={i}
										speed={0.01 + Math.random() * 0.02}
										x={(Math.random() - 0.5) * 10}
										z={(Math.random() - 0.5) * 5}
										size={0.1 + Math.random() * 0.3}
									/>
								))}

								{/* Adds realistic reflections to the bubbles */}
								<Environment preset="city" />
							</Canvas>
						</div>
						{/* Water background */}
						{/* <div className="absolute inset-0 pointer-events-none">
							<WaterCanvas />
						</div> */}

						{/* About Us Section */}
						<div
							className="py-20 px-4 relative"
							style={{
								background: `linear-gradient(180deg, rgba(56, 182, 255, 0.03) 0%, rgba(255, 255, 255, 0.9) 50%, rgba(56, 182, 255, 0.03) 100%)`,
							}}
						>
							<div className="max-w-6xl mx-auto relative">
								<div className="text-center mb-16">
									<h2 style={{
										position: "relative",
										margin: "0",
										fontSize: "2.2em",
										fontWeight: "900",
										color: "#fff",
										zIndex: "1",
										overflow: "hidden",
										transform: "perspective(800px) rotateY(15deg) translateZ(40px) ",
										animation: "fadeInUp 1s ease-out"
									}}>
										About Our Product
									</h2>
									<p className="text-xl text-gray-700 max-w-3xl mx-auto">
										Redefining hydration while protecting
										our planet
									</p>
								</div>

								<div className="grid md:grid-cols-2 gap-12 items-center mb-16">
									<div >
										<h3 className="text-3xl font-bold mb-6 text-center mission-3d-title">
											Our Mission
										</h3>
										<div className="space-y-4 text-gray-800">
											<p className="text-lg mission-3d-paragraph">
												Impact Water is a sustainable
												carton water company committed
												to providing premium
												mineral-enriched drinking water
												while significantly reducing
												plastic waste.
											</p>
											<p className="text-lg mission-3d-paragraph">
												With 90% of plastic not recycled
												and 8 million metric tons ending
												up in our oceans annually, our
												eco-conscious packaging ensures
												refreshing drinks crafted to
												positively impact both your
												health and the planet.
											</p>
											<p className="text-lg mission-3d-paragraph">
												Every carton you choose helps us
												move closer to a plastic-free
												future, one sip at a time.
											</p>
										</div>
									</div>
									<div
										className="group rounded-2xl shadow-xl p-8 border-2 bg-white/90 backdrop-blur-sm"
										style={{
											borderColor: colors.skyBlue,
										}}
									>
										{/* <div style={{width: "100%", height: "260px", perspective: "900px"}}>
											<div style={{
												width: "220px",
												height:"220px",
												margin: "0 auto",
												position: "relative",
												transformStyle: "preserve-3d"
											}}>
												<div style={faceStyle(0)}>
													<img src={ProductImage} style={imgStyle} />
												</div>
												<div style={faceStyle(90)}>
													<img src={ProductImage2} style={imgStyle} />
												</div>
												<div style={faceStyle(180)}>
													<img src={ProductImage3} style={imgStyle}/>
												</div>
												<div style={faceStyle(-90)}>
													<img src={ProductImage4} style={imgStyle} />
												</div>
											</div>
										</div> */}
										<img
											src={Img11}
											alt="Impact Water Product"
											className="w-full h-auto rounded-xl group-hover:scale-125"
										/>
									</div>
								</div>

								{/* Key Features */}
								<div className="grid md:grid-cols-3 gap-8 mb-16">
									<div
										className="rounded-xl shadow-lg p-8 text-center transition-all duration-300 border-2 hover:border-opacity-100 bg-white/90 backdrop-blur-sm"
										style={{
											borderColor: colors.skyBlue,
											borderOpacity: 0.3,
										}}
									>
										<div
											className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
											style={{
												backgroundColor: colors.skyBlue,
											}}
										>
											<Droplets
												size={32}
												className="text-white"
											/>
										</div>
										<h4 className="text-xl font-bold text-gray-900 mb-4">
											Eco-Friendly Packaging
										</h4>
										<p className="text-gray-700">
											FSC-certified paper cartons that are
											100% recyclable and BPA-free
										</p>
									</div>
									<div
										className="rounded-xl shadow-lg p-8 text-center transition-all duration-300 border-2 hover:border-opacity-100 bg-white/90 backdrop-blur-sm"
										style={{
											borderColor: colors.brightBlue,
											borderOpacity: 0.3,
										}}
									>
										<div
											className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
											style={{
												backgroundColor:
													colors.brightBlue,
											}}
										>
											<Recycle
												size={32}
												className="text-white"
											/>
										</div>
										<h4 className="text-xl font-bold text-gray-900 mb-4">
											Premium Mineral-Enriched
										</h4>
										<p className="text-gray-700">
											Infused with essential minerals for
											crisp, refreshing taste and enhanced
											wellness
										</p>
									</div>
									<div
										className="rounded-xl shadow-lg p-8 text-center transition-all duration-300 border-2 hover:border-opacity-100 bg-white/90 backdrop-blur-sm"
										style={{
											borderColor: colors.oceanBlue,
											borderOpacity: 0.3,
										}}
									>
										<div
											className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
											style={{
												backgroundColor:
													colors.oceanBlue,
											}}
										>
											<Truck
												size={32}
												className="text-white"
											/>
										</div>
										<h4 className="text-xl font-bold text-gray-900 mb-4">
											Made in India
										</h4>
										<p className="text-gray-700">
											Proudly packaged in India, adhering
											to the highest quality and hygiene
											standards
										</p>
									</div>
								</div>

								{/* Why Choose Us */}
								<div
									className="rounded-3xl p-12 text-white mb-16 relative overflow-hidden"
									style={{
										background: `linear-gradient(135deg, ${colors.brightBlue} 0%, ${colors.oceanBlue} 50%, ${colors.deepSeaBlue} 100%)`,
									}}
								>
									<h3 className="text-3xl font-bold mb-8 text-center relative z-10">
										Why Choose Impact Water?
									</h3>
									<div className="grid md:grid-cols-2 gap-8 relative z-10">
										<div className="space-y-6">
											<div className="flex items-start">
												<div
													className="w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0"
													style={{
														backgroundColor:
															"rgba(255, 255, 255, 0.2)",
													}}
												>
													<span className="text-white">
														✓
													</span>
												</div>
												<div>
													<h4 className="text-xl font-semibold mb-2">
														Sustainable Solution
													</h4>
													<p
														style={{
															color: "#b3e0ff",
														}}
													>
														Every carton saves
														plastic from entering
														our oceans and landfills
													</p>
												</div>
											</div>
											<div className="flex items-start">
												<div
													className="w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0"
													style={{
														backgroundColor:
															"rgba(255, 255, 255, 0.2)",
													}}
												>
													<Shield
														size={16}
														className="text-white"
													/>
												</div>
												<div>
													<h4 className="text-xl font-semibold mb-2">
														Health Conscious
													</h4>
													<p
														style={{
															color: "#b3e0ff",
														}}
													>
														Pure, mineral-enriched
														water free from harmful
														chemicals
													</p>
												</div>
											</div>
										</div>
										<div className="space-y-6">
											<div className="flex items-start">
												<div
													className="w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0"
													style={{
														backgroundColor:
															"rgba(255, 255, 255, 0.2)",
													}}
												>
													<Leaf
														size={16}
														className="text-white"
													/>
												</div>
												<div>
													<h4 className="text-xl font-semibold mb-2">
														Convenient & Portable
													</h4>
													<p
														style={{
															color: "#b3e0ff",
														}}
													>
														Perfect for work,
														travel, gym, or home use
													</p>
												</div>
											</div>
											<div className="flex items-start">
												<div
													className="w-8 h-8 rounded-full flex items-center justify-center mr-4 flex-shrink-0"
													style={{
														backgroundColor:
															"rgba(255, 255, 255, 0.2)",
													}}
												>
													<span className="text-white">
														₹
													</span>
												</div>
												<div>
													<h4 className="text-xl font-semibold mb-2">
														Cost Effective
													</h4>
													<p
														style={{
															color: "#b3e0ff",
														}}
													>
														Premium quality water at
														competitive prices with
														bulk discounts
													</p>
												</div>
											</div>
										</div>
									</div>
								</div>

								{/* Product Carousel Section */}
								<div className="mb-16">
									<div className="text-center mb-12">
										<h2
											className="text-4xl font-bold mb-4"
											style={{
												color: colors.deepSeaBlue,
											}}
										>
											Our Products
										</h2>
										<p className="text-lg text-gray-700 max-w-2xl mx-auto">
											Choose from various pack sizes to
											suit your hydration needs. Hover
											over cards to see details.
										</p>
									</div>
									{/* Featured Products Section with Carousel */}
									<div className="mt-12">
										<h3
											className="text-3xl font-bold mb-6"
											style={{
												color: colors.deepSeaBlue,
											}}
										>
											Featured Products
										</h3>
										<ProductCarousel
											products={featuredProducts}
										/>
									</div>
								</div>

								{/* Call to Action */}
								<div
									className="text-center rounded-3xl shadow-xl p-12 border-2 bg-white/90 backdrop-blur-sm"
									style={{
										borderColor: colors.brightBlue,
									}}
								>
									<h3
										className="text-3xl font-bold mb-6"
										style={{ color: colors.deepSeaBlue }}
									>
										Join the Hydration Revolution
									</h3>
									<p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
										Make the switch to sustainable hydration
										today. Choose Impact Water and be part
										of the solution to plastic pollution.
									</p>
									<div className="flex flex-col sm:flex-row gap-4 justify-center">
										<button
											className="px-8 py-4 rounded-full text-lg font-semibold text-white transition-all hover:shadow-lg"
											style={{
												backgroundColor:
													colors.brightBlue,
												hover: {
													backgroundColor:
														colors.deepAqua,
												},
											}}
											onMouseEnter={(e) =>
												(e.target.style.backgroundColor =
													colors.deepAqua)
											}
											onMouseLeave={(e) =>
												(e.target.style.backgroundColor =
													colors.brightBlue)
											}
										>
											Shop Now
										</button>
										<button
											className="px-8 py-4 rounded-full text-lg font-semibold transition-all hover:shadow-lg border-2"
											style={{
												backgroundColor: "white",
												color: colors.brightBlue,
												borderColor: colors.brightBlue,
												hover: {
													backgroundColor:
														colors.skyBlue + "10",
												},
											}}
											onMouseEnter={(e) =>
												(e.target.style.backgroundColor =
													colors.skyBlue + "10")
											}
											onMouseLeave={(e) =>
												(e.target.style.backgroundColor =
													"white")
											}
											onClick={() => navigate("/about")}
										>
											Learn More
										</button>
									</div>
								</div>
							</div>
						</div>
					</section>
				)}
			</div>
		</div>
	);
};

export default Store;
