import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch("https://fakestoreapi.com/products");
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) return <div className="p-8 text-center text-white">Loading...</div>;
    if (error) return <div className="p-8 text-center text-red-300">Error: {error}</div>;

    return (
        <div className="max-w-6xl mx-auto p-8 text-white">
            <h1 className="text-3xl font-bold mb-8">All Products</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(product => (
                    <Link 
                        to={`/product/${product.id}`} 
                        key={product.id}
                        className="block bg-white/20 backdrop-blur-md p-4 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition"
                    >
                        <div className="h-48 flex items-center justify-center mb-4">
                            <img src={product.image} className="max-h-full object-contain" />
                        </div>

                        <span className="text-xs text-gray-200 uppercase">
                            {product.category}
                        </span>

                        <h2 className="text-sm font-medium mt-1 line-clamp-2">
                            {product.title}
                        </h2>

                        <div className="flex justify-between items-center mt-3">
                            <span className="text-lg font-bold text-green-300">
                                ${product.price}
                            </span>
                            <span className="text-yellow-300">
                                ★ {product.rating.rate}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}