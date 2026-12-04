import { useDispatch } from "react-redux";
import { products } from "../data/products";
import { addToCart } from "../features/cart/cartSlice";

function Products()
{
    const dispatch = useDispatch();

    return(
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="border rounded-lg overflow-hidden shadow hover:shadow-lg">
                        <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
                        <div className="p-4">
                            <h2 className="text-xl font-semibold">{product.name}</h2>
                            <p className="text-gray-600 text-sm mt-1">{product.description}</p>
                            <p className="text-lg font-bold mt-2">₹{product.price}</p>
                            <button onClick={() => dispatch(addToCart(product))}
                                className="mt-4 w-full bg-black text-white py-2 rounded hover:bg-gray-800">Add to Cart</button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}
export default Products;