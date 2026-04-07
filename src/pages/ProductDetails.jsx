import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [id]);

    if (!product) return <div className="text-white p-8">Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto p-8 text-white">
            <button onClick={() => navigate(-1)} className="mb-6 bg-white/20 px-4 py-2 rounded">
                ← Back
            </button>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/20 backdrop-blur-md p-8 rounded-xl">
                    <img src={product.image} className="max-h-80 mx-auto" />
                </div>

                <div>
                    <h1 className="text-2xl font-bold">{product.title}</h1>
                    <p className="text-3xl text-green-300">${product.price}</p>
                    <p className="mt-4">{product.description}</p>

                    <button 
                        onClick={() => addToCart(product)}
                        className="mt-6 w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}