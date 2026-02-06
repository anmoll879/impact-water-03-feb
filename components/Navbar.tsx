import { NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, User } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold tracking-wide transition-colors ${
      isActive
        ? "text-[#0AA5FF]"
        : "text-gray-800 hover:text-[#0AA5FF]"
    }`;

  return (
    <nav className="w-full sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <div
          onClick={() => navigate("/")}
          className="cursor-pointer flex flex-col leading-tight"
        >
          <h1 className="text-2xl font-extrabold tracking-widest text-[#0AA5FF]">
            IMPACT.
          </h1>
          <span className="text-xs font-semibold tracking-[0.3em] text-[#0AA5FF]">
            WATER
          </span>
        </div>

        {/* NAV LINKS */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/store" className={linkClass}>Store</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-5">
          {/* Cart */}
          <button
            onClick={() => navigate("/cart")}
            className="p-2 rounded-full hover:bg-blue-50 transition"
          >
            <ShoppingCart className="w-5 h-5 text-gray-800 hover:text-[#0AA5FF]" />
          </button>

          {/* My Account */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-blue-50 transition">
              <User className="w-5 h-5 text-gray-800 group-hover:text-[#0AA5FF]" />
              <span className="text-sm font-semibold text-gray-800 group-hover:text-[#0AA5FF] hidden sm:block">
                My Account
              </span>
            </button>

            {/* Dropdown */}
            <div className="absolute right-0 mt-2 w-44 bg-white shadow-xl rounded-lg border opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition">
              <button
                onClick={() => navigate("/login")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-blue-50"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-blue-50"
              >
                Register
              </button>
              <button
                onClick={() => navigate("/profile")}
                className="block w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-blue-50"
              >
                Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
