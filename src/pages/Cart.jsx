import { useDispatch, useSelector } from "react-redux";
import { decreaseQuantity, increaseQuantity, removeFromCart } from "../features/cart/cartSlice";

function Cart()
{
    const items = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const totalAmount = items.reduce((total, item) => total + item.price*item.quantity, 0);
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    if(items.length === 0)
    {
        return(
            <div className="max-w-7xl mx-auto px-4 py-16 text-center">
                <h1 className="text-3xl font-bold">Your Cart is Empty!</h1>
                <p className="text-gray-600 mt-2">Add some products to see them here.</p>
            </div>
        );
    }

    return(
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Your Cart ({totalItems} items)</h1>
            <div className="space-y-4">
                {items.map((item) => (
                    <div key={item.id} className="flex gap-4 border rounded-lg p-4 items-center">
                        <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />

                        <div className="flex-1">
                            <h2 className="font-semibold">{item.name}</h2>
                            <p className="text-gray-600">₹{item.price}</p>
                            <p className="font-bold mt-1">Total: ₹{item.price * item.quantity}</p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button onClick={() => dispatch(decreaseQuantity(item.id))}
                                className="w-8 h-8 border rounded">
                                -
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => dispatch(increaseQuantity(item.id))} className="w-8 h-8 border rounded">
                                +
                            </button>
                        </div>

                        <button onClick={() => dispatch(removeFromCart(item.id))} className="bg-red-500 text-white px-4 py-2 rounded">
                            Remove 
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-8 border-t pt-4 text-right">
                <h2 className="text-2xl font-bold">Total Amount: ₹{totalAmount}</h2>
            </div>
        </div>
    );
}

export default Cart;