import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Product() {
    const [products, setProducts] = useState([]); // Renamed state to `products`

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const result = await axios.get("http://localhost:8000/api/fetch_product");
            console.log(result.data.products); // Access `products` instead of `data`
            setProducts(result.data.products); // Update state with products
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between">
                <label className="text-2xl font-bold">All Product</label>
                <Link to={'/add_product'} className="h-[1.6rem] bg-slate-400 rounded-md px-2">
                    Add Product
                </Link>
            </div>
            <div>
                <div className="flex gap-4 mt-6">
                    {/* Render products */}
                    {products.length > 0 ? (
                        products.map((product, index) => (
                            <div key={index} className="border p-2 mb-2 w-fit">
                                <h2 className="font-bold">Name: {product.name}</h2>
                                <p>Price: ₹{product.price}</p>
                                <p>Description: {product.desc}</p>
                                {product.file && (
                                    <img 
                                        src={`http://localhost:8000/${product.file}`} 
                                        alt={product.name} 
                                        className="w-32 h-32 object-cover mt-2"
                                    />
                                )}
                            </div>
                        ))
                    ) : (
                        <p>No products found</p>
                    )}
                </div>
            </div>
        </div>
    );
}