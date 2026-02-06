import React, { useEffect, useState, useContext } from 'react';
import { ArrowDownUp, ChevronLeft, ChevronRight } from 'lucide-react';
import ImgProduct from '../assests/ProductImage.png';
import ImgProduct2 from "../assests/ProductSide2.png";
import ImgProduct3 from "../assests/ProductSide3.png";
import ImgProduct4 from "../assests/ProductSide4.png";
import { CartContext } from "@/context/CartContext";
import { useNavigate } from 'react-router-dom';
import { ProductCarousel } from '@/components/ProductCarousel';

// Color palette
const colors = {
  skyBlue: '#38B6FF',
  brightBlue: '#0AA5FF',
  oceanBlue: '#009BF0',
  deepAqua: '#008EE0',
  strongBlue: '#0081CE',
  deepSeaBlue: '#0067A3'
};

export default function Product() {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedImage, setSelectedImage] = useState(ImgProduct);
  const [showZoom, setShowZoom] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [reviewForm, setReviewForm] = useState({
    name: '',
    email: '',
    review: '',
    saveInfo: false
  });
  const { addToCart } = useContext(CartContext);

  const featuredProducts = [
    { title: 'Pack of 12', price: '₹834.00', image: ImgProduct },
    { title: 'Pack of 6', price: '₹534.00', image: ImgProduct },
    { title: 'Pack of 24', price: '₹1,434.00', image: ImgProduct },
    { title: 'Pack of 18', price: '₹1,134.00', image: ImgProduct },
    { title: 'Pack of 30', price: '₹1,734.00', image: ImgProduct },
    { title: 'Pack of 36', price: '₹2,034.00', image: ImgProduct }
  ];

  const productImages = [ImgProduct, ImgProduct2, ImgProduct3, ImgProduct4];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    console.log('Review submitted:', { ...reviewForm, rating });
  };

  return (
    <div className="min-h-screen p-8 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-wider">IMPACT.</h1>
            <p className="text-sm">WATER</p>
          </div>
          <button>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Main Product Card */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Product Image Section with Zoom */}
            <div className="flex flex-col items-center">
              <div className="relative w-full max-w-md">
                <div
                  className="relative aspect-square flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden cursor-crosshair"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setShowZoom(true)}
                  onMouseLeave={() => setShowZoom(false)}
                >
                  <img
                    src={selectedImage}
                    alt="Impact Water Premium Mineral-Enriched Drinking Water"
                    className="max-w-full max-h-full object-contain"
                  />
                  {/* <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg hover:shadow-xl transition-shadow z-10">
                    <ArrowDownUp className="w-5 h-5 text-black rotate-45" />
                  </button> */}

                  {/* Zoom Lens Overlay */}
                  {showZoom && (
                    <div
                      className="absolute border-2 border-blue-500 bg-blue-100 bg-opacity-30 pointer-events-none"
                      style={{
                        width: '150px',
                        height: '150px',
                        left: `calc(${zoomPosition.x}% - 75px)`,
                        top: `calc(${zoomPosition.y}% - 75px)`,
                      }}
                    />
                  )}
                </div>

                {/* Zoomed Image Display (Right Side) */}
                {showZoom && (
                  <div className="absolute left-full ml-4 top-0 w-[600px] h-[500px] bg-white border-2 border-gray-300 rounded-lg shadow-2xl overflow-hidden z-50 hidden lg:block">
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage: `url(${selectedImage})`,
                        backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                        backgroundSize: '250%',
                        backgroundRepeat: 'no-repeat',
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-3 mt-6">
                {productImages.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`w-16 h-16 bg-gray-100 rounded border-2 cursor-pointer transition-all flex items-center justify-center ${selectedImage === image
                        ? 'border-blue-500 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-blue-400'
                      }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details Section */}
            <div className="flex flex-col">
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">
                  Category: <span className="text-gray-600">Uncategorized</span> |
                  Tags: <span className="text-gray-600">Mineral Water, Plain Water</span>
                </p>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 uppercase">
                Impact Water – Premium Mineral-Enriched Drinking Water, 500ml (Pack of 12)
              </h2>

              <div className="flex items-center gap-2 mb-6">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  IN STOCK
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                Impact Water is a sustainable carton water company committed to redefining hydration while reducing plastic waste. With 90% of plastic not recycled and 8 million metric tons ending up in our oceans annually, our ecoconscious packaging ensures refreshing drinks crafted to positively impact the planet.
              </p>

              <div className="text-4xl font-bold text-gray-900 mb-6">
                ₹834.00
              </div>

              {/* Quantity and Add to Cart */}
              <div className="flex gap-4 mb-8">
                <div className="flex items-center border-2 border-gray-300 rounded">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors text-gray-700 font-bold"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center border-x-2 border-gray-300 py-2 focus:outline-none text-gray-900"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors text-gray-700 font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  className="flex-1 text-white font-semibold py-3 px-6 rounded"
                  style={{ backgroundColor: colors.brightBlue }}
                  onClick={() => {
                    addToCart({
                      id: "impact-water-pack-12",
                      title: "Impact Water – Pack of 12",
                      price: 834,
                      image: ImgProduct,
                      quantity: quantity,
                    }); 

                    setQuantity(1); // reset to 1, not 0 (important UX)
                  }}

                >
                  ADD TO CART
                </button>

                <button
                  className="text-white font-semibold py-3 px-6 rounded transition-colors"
                  style={{ backgroundColor: colors.deepSeaBlue }}
                  onMouseEnter={(e) => (e.target.style.backgroundColor = colors.strongBlue)}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = colors.deepSeaBlue)}
                >
                  BUY NOW
                </button>
              </div>

              <div className="border-t pt-6">
                <p className="text-sm text-gray-600 mb-2">
                  Category: <span className="text-gray-700">Uncategorized</span>
                </p>
                <p className="text-sm text-gray-600">
                  Tags: <span className="text-gray-700">Mineral Water, Plain Water</span>
                </p>
              </div>

              {/* Social Share Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  className="w-10 h-10 text-white rounded flex items-center justify-center transition-colors"
                  style={{ backgroundColor: colors.brightBlue }}
                  onMouseEnter={(e) => (e.target.style.backgroundColor = colors.deepAqua)}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = colors.brightBlue)}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </button>
                <button className="w-10 h-10 bg-black text-white rounded flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </button>
                <button className="w-10 h-10 bg-red-600 text-white rounded flex items-center justify-center hover:bg-red-700 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </button>
                <button className="w-10 h-10 bg-gray-800 text-white rounded flex items-center justify-center hover:bg-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Description Tab Section */}
          <div className="border-t bg-gray-50">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-6 py-4 font-semibold transition-colors ${activeTab === 'description'
                    ? 'text-gray-900 border-b-2 bg-white'
                    : 'text-gray-500 hover:text-gray-900'
                  }`}
                style={{ borderColor: activeTab === 'description' ? colors.deepSeaBlue : 'transparent' }}
              >
                DESCRIPTION
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-6 py-4 font-semibold transition-colors ${activeTab === 'reviews'
                    ? 'text-gray-900 border-b-2 bg-white'
                    : 'text-gray-500 hover:text-gray-900'
                  }`}
                style={{ borderColor: activeTab === 'reviews' ? colors.deepSeaBlue : 'transparent' }}
              >
                REVIEWS (0)
              </button>
            </div>

            {/* Description Tab Content */}
            {activeTab === 'description' && (
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">About this item</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1 text-xl">✓</span>
                    <span className="text-gray-700">
                      <strong>Premium Mineral-Enriched Hydration</strong> – Each 500ml carton is infused with essential minerals for a crisp, refreshing taste and enhanced wellness. Perfect for daily hydration with a premium touch.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1 text-xl">✓</span>
                    <span className="text-gray-700">
                      <strong>Eco-Friendly Paper-Based Carton</strong> – Say goodbye to plastic bottles. Our sustainable, FSC-certified paper cartons help reduce plastic waste and environmental impact.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1 text-xl">✓</span>
                    <span className="text-gray-700">
                      <strong>100% Recyclable & BPA-Free</strong> – Safe for you and the planet. Our packaging is completely BPA-free and fully recyclable, ensuring both health and sustainability.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1 text-xl">✓</span>
                    <span className="text-gray-700">
                      <strong>Convenient & Travel-Friendly</strong> – Compact 500ml size makes it easy to carry in bags, cars, or gym kits. Stay hydrated at work, on the go, or post-workout.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-3 mt-1 text-xl">✓</span>
                    <span className="text-gray-700">
                      <strong>Made in India with Global Standards</strong> – Proudly packaged in India, adhering to the highest quality and hygiene standards. A smart choice for health-conscious and eco-aware consumers.
                    </span>
                  </li>
                </ul>
              </div>
            )}

            {/* Reviews Tab Content */}
            {activeTab === 'reviews' && (
              <div className="p-8">
                <div className="mb-8">
                  <p className="text-gray-600 mb-6">There are no reviews yet.</p>
                </div>

                <div className="border-t pt-8">
                  <h3 className="text-xl font-bold mb-6 text-gray-900">
                    Be the first to review "Impact Water – Premium Mineral-Enriched Drinking Water, 500ml (Pack of 12)"
                  </h3>

                  <form onSubmit={handleSubmitReview}>
                    <p className="text-sm text-gray-600 mb-4">
                      Your email address will not be published. Required fields are marked <span className="text-red-500">*</span>
                    </p>

                    {/* Star Rating */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your rating <span className="text-red-500">*</span>
                      </label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(0)}
                            className="text-2xl focus:outline-none"
                          >
                            <span style={{ color: star <= (hoveredRating || rating) ? '#fbbf24' : '#d1d5db' }}>★</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Review Text */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your review <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={reviewForm.review}
                        onChange={(e) => setReviewForm({ ...reviewForm, review: e.target.value })}
                        rows="5"
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 text-gray-900"
                        required
                      ></textarea>
                    </div>

                    {/* Name */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={reviewForm.name}
                        onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 text-gray-900"
                        required
                      />
                    </div>

                    {/* Email */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={reviewForm.email}
                        onChange={(e) => setReviewForm({ ...reviewForm, email: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 text-gray-900"
                        required
                      />
                    </div>

                    {/* Save Info Checkbox */}
                    <div className="mb-6">
                      <label className="flex items-center text-sm text-gray-700">
                        <input
                          type="checkbox"
                          checked={reviewForm.saveInfo}
                          onChange={(e) => setReviewForm({ ...reviewForm, saveInfo: e.target.checked })}
                          className="mr-2"
                        />
                        Save my name, email, and website in this browser for the next time I comment.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="px-8 py-3 bg-gray-800 text-white font-semibold rounded hover:bg-gray-700 transition-colors"
                    >
                      Submit
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Featured Products Section with Carousel */}
        <div className="mt-12">
          <h3 className="text-3xl font-bold mb-6">Featured Products</h3>
          <ProductCarousel products={featuredProducts} />
        </div>
      </div>
    </div>
  );
}