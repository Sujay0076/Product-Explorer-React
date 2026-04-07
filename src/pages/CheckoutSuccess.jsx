import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CheckoutSuccess() {
    const navigate = useNavigate();
    const { clearCart } = useCart();
    const [showCheck, setShowCheck] = useState(false);

    useEffect(() => {
        clearCart();
        setTimeout(() => setShowCheck(true), 300);
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-400 to-blue-500">
            <div className="text-center p-8 bg-white/20 backdrop-blur-md rounded-xl shadow-xl">

                {/* CHECK ICON */}
                <div className="mb-6">
                    <div className={`w-24 h-24 mx-auto rounded-full border-4 border-white flex items-center justify-center ${showCheck ? 'scale-100' : 'scale-0'} transition-transform duration-500`}>
                        <svg className={`w-12 h-12 text-white ${showCheck ? 'opacity-100' : 'opacity-0'} transition-opacity delay-300`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                        </svg>
                    </div>

                    <div className={`mt-4 text-6xl ${showCheck ? 'opacity-100' : 'opacity-0'} transition-opacity delay-500`}>
                        🎉
                    </div>
                </div>

                {/* TEXT */}
                <h1 className={`text-3xl font-bold text-white mb-2 ${showCheck ? 'opacity-100' : 'opacity-0'} transition-opacity delay-700`}>
                    Order Placed Successfully!
                </h1>

                <p className={`text-white/80 mb-6 ${showCheck ? 'opacity-100' : 'opacity-0'} transition-opacity delay-900`}>
                    Thank you for your purchase
                </p>

                {/* BUTTON */}
                <button 
                    onClick={() => navigate("/")}
                    className={`px-6 py-3 bg-white text-black rounded-lg hover:scale-105 transition delay-1000 ${showCheck ? 'opacity-100' : 'opacity-0'}`}
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    );
}