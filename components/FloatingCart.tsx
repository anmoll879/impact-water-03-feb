import { useContext } from "react";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "@/context/CartContext";

const FloatingCart = () => {
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div
      className="fixed bottom-8 right-8 z-[9999] bg-[#0AA5FF] text-white rounded-full p-4 shadow-lg cursor-pointer hover:scale-105 transition"
      onClick={() => navigate("/cart")}
    >
      <ShoppingCart size={24} />

      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-white text-[#0067A3] rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
          {cartCount}
        </span>
      )}
    </div>
  );
};

export default FloatingCart;
