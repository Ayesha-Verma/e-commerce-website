import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-black to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold">Big Sale is Live! 🔥</h1>
          <p className="text-gray-300 mt-4 text-lg max-w-xl mx-auto">
            Up to 50% off on Headphones, Watches, Shoes and more.
            Shop now before stock ends.
          </p>
          <Link to="/products">
            <button className="mt-8 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200">
              Shop Now →
            </button>
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="border rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-bold">🚚 Free Delivery</h3>
          <p className="text-gray-600 mt-2">On all orders above ₹999</p>
        </div>
        <div className="border rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-bold">↩️ Easy Returns</h3>
          <p className="text-gray-600 mt-2">7-day hassle-free return policy</p>
        </div>
        <div className="border rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-bold">🔒 Secure Payment</h3>
          <p className="text-gray-600 mt-2">100% safe and secure checkout</p>
        </div>
      </div>
    </div>
  );
}

export default Home;