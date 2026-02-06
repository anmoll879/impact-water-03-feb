import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import MainLayout from "./layouts/MainLayout";
import { Home } from "./pages/Home";
import Store from "./pages/Store";
import Product from "./pages/Product";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import ScrollToTop from "./components/ScrollToTop";
import About from "./components/About";
import Contact from "./components/Contach";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";

const App = () => {
	return (
		<CartProvider>
			<Router>
				<ScrollToTop />
				<Routes>
					<Route element={<MainLayout />}>
						<Route path="/" element={<Home />} />
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
						<Route path="/profile" element={<Profile />} />
						<Route path="/store" element={<Store />} />
						<Route path="/product" element={<Product />} />
						<Route path="/cart" element={<Cart />} />
						<Route path="/checkout" element={<Checkout />} />
						<Route path="/contact" element={<Contact />} />
						<Route path="/about" element={<About />} />
					</Route>
				</Routes>
			</Router>
		</CartProvider>
	);
};

export default App;
