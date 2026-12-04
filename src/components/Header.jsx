import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const items = useSelector((state) => state.cart.items);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-2">
          <span className="bg-black text-white w-9 h-9 flex items-center justify-center rounded-full font-bold text-xl">S</span>
          <span className="text-2xl font-bold">Shop<span className="text-blue-600">Kart</span></span>
        </Link>

        <div className="flex items-center gap-6 font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/products" className="hover:text-blue-600">Products</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/cart" className="relative bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800">
            🛒 Cart
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full font-bold">
              {totalItems}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;