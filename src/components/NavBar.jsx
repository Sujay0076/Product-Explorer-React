import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function NavBar() {
    const { cartCount } = useCart();
    
    return (
        <nav className="bg-white/20 backdrop-blur-md text-white p-4 shadow-md">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold tracking-wide">
                    Product Explorer
                </Link>
                <div className="flex gap-6">
                    <Link to="/" className="hover:text-gray-200">Home</Link>
                    <Link to="/cart" className="hover:text-gray-200 relative">
                        Cart
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
}