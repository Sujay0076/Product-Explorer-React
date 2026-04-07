import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
    const navigate = useNavigate();
    const { cart, removeFromCart } = useCart();

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    if (cart.length === 0) {
        return (
            <div className="max-w-4xl mx-auto p-8 text-center text-white">
                <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
                <p>Your cart is empty</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-8 text-white">
            <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

            <div className="space-y-4 mb-8">
                {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-white/20 backdrop-blur-md rounded-xl shadow">
                        <img 
                            src={item.image} 
                            className="w-20 h-20 object-contain"
                        />

                        <div className="flex-1">
                            <h3>{item.title}</h3>
                            <p className="text-green-300 font-bold">${item.price}</p>
                        </div>

                        <button 
                            onClick={() => removeFromCart(item.id)}
                            className="px-4 py-2 bg-red-500 rounded hover:bg-red-600"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            {/* TOTAL + CHECKOUT */}
            <div className="bg-white/20 backdrop-blur-md p-6 rounded-xl shadow">
                <div className="flex justify-between text-xl font-bold mb-4">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                </div>

                <button 
                    onClick={() => navigate("/checkout-success")}
                    className="w-full py-3 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg hover:scale-105 transition"
                >
                    Checkout
                </button>
            </div>
        </div>
    );
}