import { useContext, useState } from "react";
import { CartContext } from "@/context/CartContext";
import { CreditCard, Wallet, Building2, Package, CheckCircle2, ArrowLeft, Lock } from "lucide-react";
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

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const [currentStep, setCurrentStep] = useState(1); // 1: Details, 2: Payment, 3: Success
  const [selectedPayment, setSelectedPayment] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId] = useState(`ORD${Date.now()}`);

  const navigate = useNavigate();

  
if (cart.length === 0 && currentStep !== 3) {
  navigate("/cart");
  return null;
}

  const [shippingDetails, setShippingDetails] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = 50;
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + shipping + tax;

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      description: 'Visa, Mastercard, RuPay'
    },
    {
      id: 'upi',
      name: 'UPI',
      icon: Wallet,
      description: 'Google Pay, PhonePe, Paytm'
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: Building2,
      description: 'All major banks'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: Package,
      description: 'Pay when you receive'
    }
  ];

  const handleInputChange = (e) => {
    setShippingDetails({
      ...shippingDetails,
      [e.target.name]: e.target.value
    });
  };

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    setCurrentStep(2);
  };

  const handlePlaceOrder = async () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep(3);
      // Clear cart after successful order
      setTimeout(() => {
        clearCart();
      }, 2000);
    }, 2000);
  };

  // Success Screen
  if (currentStep === 3) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-lg shadow-2xl p-12 text-center border-2" style={{ borderColor: colors.skyBlue }}>
            <div className="mb-6">
              <div className="w-24 h-24 rounded-full mx-auto flex items-center justify-center border-4" style={{ borderColor: colors.brightBlue }}>
                <CheckCircle2 className="w-16 h-16" style={{ color: colors.brightBlue }} />
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-black mb-4">Order Successful!</h1>
            <p className="text-xl text-gray-600 mb-8">
              Thank you for your purchase. Your order has been confirmed.
            </p>

            <div className="rounded-lg p-6 mb-8 border-2 border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-left">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Order ID</p>
                  <p className="text-lg font-bold text-black">{orderId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                  <p className="text-lg font-bold text-black">₹{total.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                  <p className="text-lg font-bold text-black capitalize">{selectedPayment.replace('_', ' ')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                  <p className="text-lg font-bold text-black">3-5 Business Days</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-gray-600">
                A confirmation email has been sent to <strong className="text-black">{shippingDetails.email}</strong>
              </p>
              <p className="text-gray-600">
                You can track your order using the order ID above.
              </p>
            </div>

            <div className="mt-8 flex gap-4 justify-center">
              <button
                onClick={() => navigate("/store")}
                className="px-8 py-3 text-white font-semibold rounded-lg transition-all hover:shadow-lg"
                style={{ backgroundColor: colors.brightBlue }}
                onMouseEnter={(e) => e.target.style.backgroundColor = colors.deepAqua}
                onMouseLeave={(e) => e.target.style.backgroundColor = colors.brightBlue}
              >
                Continue Shopping
              </button>
              <button
                className="px-8 py-3 border-2 font-semibold rounded-lg transition-all hover:bg-gray-50"
                style={{ borderColor: colors.skyBlue, color: colors.deepSeaBlue }}
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => currentStep === 2 ? setCurrentStep(1) : window.history.back()}
            className="flex items-center gap-2 text-gray-600 hover:text-black mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-black font-medium">Back</span>
          </button>
          <h1 className="text-4xl font-bold tracking-wider mb-2 text-black">CHECKOUT</h1>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep >= 1 ? 'text-white' : 'bg-gray-200 text-gray-500'
                }`}
                style={{ backgroundColor: currentStep >= 1 ? colors.brightBlue : undefined }}
              >
                1
              </div>
              <span className="ml-2 font-semibold text-black">Shipping Details</span>
            </div>
            <div className="flex-1 h-1 bg-gray-200 mx-2">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: currentStep >= 2 ? '100%' : '0%',
                  backgroundColor: colors.brightBlue
                }}
              ></div>
            </div>
            <div className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  currentStep >= 2 ? 'text-white' : 'bg-gray-200 text-gray-500'
                }`}
                style={{ backgroundColor: currentStep >= 2 ? colors.brightBlue : undefined }}
              >
                2
              </div>
              <span className="ml-2 font-semibold text-black">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Shipping Details */}
            {currentStep === 1 && (
              <div className="bg-white rounded-lg shadow-lg p-8 border-2" style={{ borderColor: colors.skyBlue }}>
                <h2 className="text-2xl font-bold text-black mb-6">Shipping Information</h2>
                
                <form onSubmit={handleContinueToPayment} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={shippingDetails.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-black"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={shippingDetails.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-black"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={shippingDetails.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-black"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-black mb-2">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={shippingDetails.address}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-black"
                      required
                    ></textarea>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={shippingDetails.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-black"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        State <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={shippingDetails.state}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-black"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-black mb-2">
                        Pincode <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={shippingDetails.pincode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 text-black"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 text-white font-bold rounded-lg transition-all hover:shadow-xl"
                    style={{ backgroundColor: colors.brightBlue }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = colors.deepAqua}
                    onMouseLeave={(e) => e.target.style.backgroundColor = colors.brightBlue}
                  >
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {/* Step 2: Payment Selection */}
            {currentStep === 2 && (
              <div className="bg-white rounded-lg shadow-lg p-8 border-2" style={{ borderColor: colors.skyBlue }}>
                <h2 className="text-2xl font-bold text-black mb-6">Select Payment Method</h2>
                
                <div className="space-y-4 mb-8">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <div
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`p-6 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                          selectedPayment === method.id
                            ? 'shadow-lg'
                            : 'hover:border-gray-400'
                        }`}
                        style={{
                          borderColor: selectedPayment === method.id ? colors.brightBlue : '#e5e7eb',
                          backgroundColor: 'white'
                        }}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              selectedPayment === method.id ? 'text-white' : 'bg-gray-100 text-gray-600'
                            }`}
                            style={{ backgroundColor: selectedPayment === method.id ? colors.brightBlue : undefined }}
                          >
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-black">{method.name}</h3>
                            <p className="text-sm text-gray-600">{method.description}</p>
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              selectedPayment === method.id ? 'border-blue-500' : 'border-gray-300'
                            }`}
                          >
                            {selectedPayment === method.id && (
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.brightBlue }}></div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-6 p-4 rounded-lg border border-green-200">
                  <Lock className="w-5 h-5 text-green-600" />
                  <span className="text-black">Your payment information is encrypted and secure</span>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className={`w-full py-4 text-white font-bold rounded-lg transition-all ${
                    isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
                  }`}
                  style={{ backgroundColor: colors.brightBlue }}
                  onMouseEnter={(e) => !isProcessing && (e.target.style.backgroundColor = colors.deepAqua)}
                  onMouseLeave={(e) => !isProcessing && (e.target.style.backgroundColor = colors.brightBlue)}
                >
                  {isProcessing ? 'Processing Order...' : `Place Order - ₹${total.toFixed(2)}`}
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8 border-2" style={{ borderColor: colors.skyBlue }}>
              <h2 className="text-xl font-bold text-black mb-6 pb-4 border-b-2" style={{ borderColor: colors.skyBlue }}>
                Order Summary
              </h2>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 bg-gray-50 rounded flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-black mb-1">{item.title}</h4>
                      <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                      <p className="text-sm font-bold text-black">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between text-black">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-black">
                  <span>Shipping</span>
                  <span className="font-semibold">₹{shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-black">
                  <span>GST (18%)</span>
                  <span className="font-semibold">₹{tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-bold text-black">Total</span>
                <span className="text-2xl font-bold text-black">₹{total.toFixed(2)}</span>
              </div>

              {/* Security Badge */}
              <div className="rounded-lg p-4 border">
                <div className="flex items-center gap-2 text-sm text-black mb-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="font-semibold">Secure Checkout</span>
                </div>
                <p className="text-xs text-gray-600">
                  256-bit SSL encrypted payment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;