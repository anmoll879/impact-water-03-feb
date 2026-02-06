import { CartContext } from "@/context/CartContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Color palette
const colors = {
	skyBlue: "#38B6FF",
	brightBlue: "#0AA5FF",
	oceanBlue: "#009BF0",
	deepAqua: "#008EE0",
	strongBlue: "#0081CE",
	deepSeaBlue: "#0067A3",
};

// Product Carousel Component with autoScroll flag
export const ProductCarousel = ({ products, autoScroll = true }) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [hoveredCard, setHoveredCard] = useState(null);
	const [isTransitioning, setIsTransitioning] = useState(true);
	const { addToCart } = useContext(CartContext);
	const navigate = useNavigate();

	// Create extended array for infinite loop effect
	const extendedProducts = [
		...products.slice(-4), // Clone last 4 items at start
		...products,
		...products.slice(0, 4), // Clone first 4 items at end
	];

	const goToPrevious = () => {
		if (!isTransitioning) return;
		setCurrentIndex((prev) => prev - 1);
	};

	const goToNext = () => {
		if (!isTransitioning) return;
		setCurrentIndex((prev) => prev + 1);
	};

	// Handle infinite loop transitions
	useEffect(() => {
		if (currentIndex === -1) {
			setTimeout(() => {
				setIsTransitioning(false);
				setCurrentIndex(products.length - 1);
			}, 500);
			setTimeout(() => {
				setIsTransitioning(true);
			}, 550);
		} else if (currentIndex === products.length) {
			setTimeout(() => {
				setIsTransitioning(false);
				setCurrentIndex(0);
			}, 500);
			setTimeout(() => {
				setIsTransitioning(true);
			}, 550);
		}
	}, [currentIndex, products.length]);

	// Auto-scroll effect
	useEffect(() => {
		if (!autoScroll) return;

		const intervalId = setInterval(() => {
			goToNext();
		}, 3500);

		return () => clearInterval(intervalId);
	}, [autoScroll, currentIndex]);

	const visibleStartIndex = currentIndex + 4; // Offset by cloned items

	return (
		<div className="w-full max-w-7xl mx-auto px-4 py-8">
			<div className="relative">
				{/* Left Arrow */}
				<button
					onClick={goToPrevious}
					className="absolute -left-12 md:-left-12 top-1/2 -translate-y-1/2 z-20 p-2 bg-white rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 border-2 group"
					style={{ borderColor: colors.skyBlue }}
				>
					<ChevronLeft
						size={28}
						className="transition-colors"
						style={{ color: colors.oceanBlue }}
					/>
				</button>

				{/* Carousel Content */}
				<div className="rounded-xl overflow-x-hidden">
					<div
						className={`flex ${isTransitioning ? "transition-transform duration-500 ease-out" : ""}`}
						style={{
							transform: `translateX(-${visibleStartIndex * 25}%)`,
						}}
					>
						{extendedProducts.map((product, index) => (
							<div
								key={`${product.title}-${index}`}
								className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 px-2 md:px-3"
								onMouseEnter={() => setHoveredCard(index)}
								onMouseLeave={() => setHoveredCard(null)}
							>
								<div
									className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 border-2 group cursor-pointer"
									style={{
										borderColor:
											hoveredCard === index
												? colors.brightBlue
												: colors.skyBlue,
										transform:
											hoveredCard === index
												? "translateY(-8px)"
												: "translateY(0)",
									}}
									onClick={() => navigate("/product")}
								>
									{/* Image Container with Gradient Overlay */}
									<div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6 overflow-hidden">
										<div className="absolute inset-0 bg-gradient-to-br from-transparent to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
										<img
											src={product.image}
											alt={product.title}
											className="relative z-10 max-w-full max-h-full object-contain transform group-hover:scale-125 transition-transform duration-500"
										/>

										{/* Stock Badge */}
										<div className="absolute top-3 right-3 z-20">
											<span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800 border border-green-300">
												<span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 animate-pulse"></span>
												In Stock
											</span>
										</div>
									</div>

									{/* Product Info */}
									<div className="p-4 bg-white">
										<h4 className="text-sm font-bold text-black mb-2 line-clamp-2 min-h-[2.5rem] group-hover:text-blue-600 transition-colors">
											Impact Water – Premium
											Mineral-Enriched Drinking Water,
											500ml ({product.title})
										</h4>

										<div className="flex items-baseline gap-2 mb-4">
											<p className="text-xl font-bold text-black">
												{product.price}
											</p>
											<p className="text-xs text-gray-500 line-through">
												₹
												{(
													parseFloat(
														product.price
															.replace("₹", "")
															.replace(",", ""),
													) * 1.2
												).toFixed(2)}
											</p>
										</div>

										{/* Action Buttons */}
										{/* <div className="flex gap-2">
                      <button 
                        onClick={() => addToCart({
                          id: `impact-water-${product.title.toLowerCase().replace(/\s+/g, '-')}`,
                          title: `Impact Water – ${product.title}`,
                          price: parseFloat(product.price.replace('₹', '').replace(',', '')),
                          image: product.image,
                          quantity: 1,
                        })}
                        className="flex-1 py-2.5 px-3 text-white font-semibold rounded-lg text-sm transition-all hover:shadow-lg flex items-center justify-center gap-2"
                        style={{ backgroundColor: colors.brightBlue }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.deepAqua}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.brightBlue}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Add
                      </button>
                      
                      <button 
                        className="p-2.5 border-2 rounded-lg hover:bg-gray-50 transition-all hover:scale-110 group/btn"
                        style={{ borderColor: colors.skyBlue }}
                        title="Add to Wishlist"
                      >
                        <svg className="w-5 h-5 text-gray-600 group-hover/btn:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>

                      <button 
                        className="p-2.5 border-2 rounded-lg hover:bg-gray-50 transition-all hover:scale-110 group/btn"
                        style={{ borderColor: colors.skyBlue }}
                        title="Quick View"
                      >
                        <svg className="w-5 h-5 text-gray-600 group-hover/btn:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                    </div> */}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Right Arrow */}
				<button
					onClick={goToNext}
					className="absolute -right-12 md:-right-12 top-1/2 -translate-y-1/2 z-20 p-2 bg-white rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 border-2 group"
					style={{ borderColor: colors.skyBlue }}
				>
					<ChevronRight
						size={28}
						className="transition-colors"
						style={{ color: colors.oceanBlue }}
					/>
				</button>

				{/* Progress Dots */}
				<div className="flex justify-center gap-2 mt-6">
					{products.map((_, index) => (
						<button
							key={index}
							onClick={() => setCurrentIndex(index)}
							className="transition-all duration-300 rounded-full"
							style={{
								width: currentIndex === index ? "32px" : "8px",
								height: "8px",
								backgroundColor:
									currentIndex === index
										? colors.brightBlue
										: "#d1d5db",
							}}
						/>
					))}
				</div>
			</div>
		</div>
	);
};
