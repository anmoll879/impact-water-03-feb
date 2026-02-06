import { useContext } from "react";
import { CartContext } from "@/context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Color palette matching Product component
const colors = {
  skyBlue: '#38B6FF',
  brightBlue: '#0AA5FF',
  oceanBlue: '#009BF0',
  deepAqua: '#008EE0',
  strongBlue: '#0081CE',
  deepSeaBlue: '#0067A3'
};

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-wider mb-2">SHOPPING CART</h1>
          <p className="text-gray-100">
            {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items Section */}
          <div className="lg:col-span-2">
            {cart.length === 0 ? (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-gray-300" />
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Your cart is empty</h2>
                <p className="text-gray-600 mb-6">Add some products to get started!</p>
                <button
                  className="px-8 py-3 text-white font-semibold rounded-lg transition-all hover:shadow-lg"
                  style={{ backgroundColor: colors.brightBlue }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = colors.deepAqua}
                  onMouseLeave={(e) => e.target.style.backgroundColor = colors.brightBlue}
                  onClick={() => navigate("/store")}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border-2"
                    style={{ borderColor: colors.skyBlue }}
                  >
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <div className="w-32 h-32 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 border-2 border-gray-100">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="max-w-full max-h-full object-contain p-2"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-500 mb-3">
                            Category: Mineral Water
                          </p>
                          <div className="flex items-center gap-4">
                            <span className="text-2xl font-bold text-gray-900">
                              ₹{item.price.toFixed(2)}
                            </span>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                              In Stock
                            </span>
                          </div>
                        </div>

                        {/* Quantity Controls & Remove */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center border-2 border-gray-300 rounded">
                            <button
                              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="px-3 py-2 hover:bg-gray-100 transition-colors"
                            >
                              <Minus className="w-4 h-4 text-gray-700" />
                            </button>
                            <span className="w-16 text-center border-x-2 border-gray-300 py-2 font-semibold text-gray-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-3 py-2 hover:bg-gray-100 transition-colors"
                            >
                              <Plus className="w-4 h-4 text-gray-700" />
                            </button>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-gray-500">Subtotal</p>
                              <p className="text-xl font-bold text-gray-900">
                                ₹{(item.price * item.quantity).toFixed(2)}
                              </p>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              title="Remove item"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary Section */}
          {cart.length > 0 && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8 border-2" style={{ borderColor: colors.skyBlue }}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2" style={{ borderColor: colors.skyBlue }}>
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal ({cart.length} items)</span>
                    <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="font-semibold">₹{shipping.toFixed(2)}</span>
                  </div>
                  <div className="border-t-2 pt-4" style={{ borderColor: colors.skyBlue }}>
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold text-gray-900">Total</span>
                      <span className="text-3xl font-bold text-gray-900">₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Promo Code Section */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded focus:outline-none focus:border-blue-500 text-black"
                    />
                    <button
                      className="px-4 py-2 border-2 rounded font-semibold hover:bg-gray-50 transition-colors"
                      style={{ borderColor: colors.skyBlue, color: colors.deepSeaBlue }}
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    className="w-full py-4 text-white font-bold rounded-lg transition-all hover:shadow-xl flex items-center justify-center gap-2"
                    style={{ backgroundColor: colors.brightBlue }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = colors.deepAqua}
                    onMouseLeave={(e) => e.target.style.backgroundColor = colors.brightBlue}
                    onClick={() => navigate("/checkout")}
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    className="w-full py-4 border-2 font-bold rounded-lg transition-all hover:bg-gray-50"
                    style={{ borderColor: colors.skyBlue, color: colors.deepSeaBlue }}
                     onClick={() => navigate("/store")}
                  >
                    Continue Shopping
                  </button>
                </div>

                {/* Security Badges */}
                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Secure Checkout</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Your payment information is processed securely
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;