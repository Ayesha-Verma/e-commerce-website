import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Classic White Sneakers', price: 2499, old: 3999, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', tag: 'Bestseller', cat: 'Fashion' },
  { id: 2, name: 'Minimal Leather Handbag', price: 3499, old: 5999, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500', tag: 'New', cat: 'Fashion' },
  { id: 3, name: 'Elegant Gold Watch', price: 4999, old: 7999, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', tag: 'Premium', cat: 'Accessories' },
  { id: 4, name: 'Black Sunglasses', price: 1299, old: 1999, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500', tag: '', cat: 'Accessories' },
  { id: 5, name: 'Denim Jacket', price: 2999, old: 4499, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', tag: 'Trending', cat: 'Fashion' },
  { id: 6, name: 'White Headphones', price: 3999, old: 5999, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', tag: '', cat: 'Electronics' },
  { id: 7, name: 'Luxury Perfume', price: 1999, old: 2999, img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500', tag: 'New', cat: 'Beauty' },
  { id: 8, name: 'Classic T-Shirt', price: 899, old: 1499, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', tag: '', cat: 'Fashion' },
]

function App() {
  const [cart, setCart] = useState([])
  const [page, setPage] = useState('home')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) && (category==='All' || p.cat===category)
  )
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const cartCount = cart.reduce((s,i)=>s+i.qty,0)

  const add = (p) => {
    const found = cart.find(i => i.id === p.id)
    if (found) setCart(cart.map(i => i.id === p.id ? {...i, qty: i.qty+1} : i))
    else setCart([...cart, {...p, qty: 1}])
  }

  return (
    <div>
      {/* HEADER + TABS */}
      <header className="header">
        <h1 onClick={()=>setPage('home')} style={{cursor:'pointer'}}>SHOP<span>KART</span></h1>
        <nav className="nav">
          <button className={page==='home'?'active':''} onClick={()=>setPage('home')}>Home</button>
          <button className={page==='products'?'active':''} onClick={()=>setPage('products')}>Products</button>
          <button className={page==='about'?'active':''} onClick={()=>setPage('about')}>About</button>
          <button className={page==='contact'?'active':''} onClick={()=>setPage('contact')}>Contact</button>
        </nav>
        <button className="cart-btn" onClick={()=>setPage('cart')}>🛒 Cart ({cartCount})</button>
      </header>

      {/* HOME PAGE */}
      {page==='home' && (
        <>
          <section className="hero">
            <p className="hero-small">NEW COLLECTION 2026</p>
            <h2>Luxury, Made<br/>Simple.</h2>
            <p className="hero-sub">Premium products. Honest prices. Delivered to you.</p>
            <button className="hero-btn" onClick={()=>setPage('products')}>Shop Now →</button>
          </section>
          <section className="features">
            <div>🚚 <b>Free Delivery</b><p>On orders over ₹999</p></div>
            <div>↩️ <b>Easy Returns</b><p>7-day return policy</p></div>
            <div>🔒 <b>Secure Payment</b><p>100% safe & secure</p></div>
            <div>⭐ <b>Top Rated</b><p>4.8/5 by customers</p></div>
          </section>
          <main>
            <h3 className="section-title">Bestsellers</h3>
            <div className="grid">
              {products.slice(0,4).map(p => (
                <div className="card" key={p.id}>
                  {p.tag && <span className="tag">{p.tag}</span>}
                  <img src={p.img} alt={p.name} />
                  <p className="stars">★★★★★ <span>(4.8)</span></p>
                  <h4>{p.name}</h4>
                  <p className="price">₹{p.price} <s>₹{p.old}</s></p>
                  <button onClick={()=>add(p)}>Add to Cart</button>
                </div>
              ))}
            </div>
            <div style={{textAlign:'center', paddingBottom:40}}>
              <button className="hero-btn" onClick={()=>setPage('products')}>View All Products →</button>
            </div>
          </main>
        </>
      )}

      {/* PRODUCTS PAGE */}
      {page==='products' && (
        <main>
          <h3 className="section-title">All Products</h3>
          <div className="filters">
            <input placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)} />
            {['All','Fashion','Accessories','Electronics','Beauty'].map(c=>(
              <button key={c} className={category===c?'filter-active':''} onClick={()=>setCategory(c)}>{c}</button>
            ))}
          </div>
          <div className="grid">
            {filtered.map(p => (
              <div className="card" key={p.id}>
                {p.tag && <span className="tag">{p.tag}</span>}
                <img src={p.img} alt={p.name} />
                <p className="stars">★★★★★ <span>(4.8)</span></p>
                <h4>{p.name}</h4>
                <p className="price">₹{p.price} <s>₹{p.old}</s></p>
                <button onClick={()=>add(p)}>Add to Cart</button>
              </div>
            ))}
          </div>
          {filtered.length===0 && <p style={{textAlign:'center', padding:40}}>No products found 😔</p>}
        </main>
      )}

      {/* ABOUT PAGE */}
      {page==='about' && (
        <main className="about">
          <h2>About ShopKart</h2>
          <p>ShopKart is your trusted online shopping destination for fashion, accessories, beauty and electronics.</p>
          <p>Our mission is simple - bring premium quality products at honest prices, with fast delivery and easy returns.</p>
          <div className="about-box">
            <div><h3>5000+</h3><p>Happy Customers</p></div>
            <div><h3>100+</h3><p>Products</p></div>
            <div><h3>4.8 ★</h3><p>Average Rating</p></div>
          </div>
          <h3 style={{marginTop:30}}>Why Shop With Us?</h3>
          <ul>
            <li>✅ 100% Genuine Products</li>
            <li>✅ Cash on Delivery Available</li>
            <li>✅ 7-Day Easy Returns</li>
            <li>✅ Fast Delivery Across India</li>
          </ul>
        </main>
      )}

      {/* CONTACT PAGE */}
      {page==='contact' && (
        <main className="about">
          <h2>Contact Us</h2>
          <p>We'd love to hear from you! Reach us anytime:</p>
          <div className="about-box">
            <div><b>📧 Email</b><p>support@shopkart.com</p></div>
            <div><b>📞 Phone</b><p>+91 98765 43210</p></div>
            <div><b>📍 Address</b><p>Jagadhri, Haryana, India</p></div>
          </div>
          <p style={{marginTop:20}}>Working Hours: Mon - Sat, 9 AM - 8 PM</p>
        </main>
      )}

      {/* CART PAGE */}
      {page==='cart' && (
        <main className="about">
          <h2>Your Cart ({cartCount} items)</h2>
          {cart.length===0 ? <><p>Your cart is empty 🛒</p><button className="hero-btn" style={{marginTop:15}} onClick={()=>setPage('products')}>Start Shopping →</button></> :
          <>
            {cart.map(i=>(
              <div className="cart-item" key={i.id}>
                <img src={i.img} /><div><b>{i.name}</b><p>₹{i.price} x {i.qty} = ₹{i.price*i.qty}</p></div>
                <button onClick={()=>setCart(cart.filter(c=>c.id!==i.id))}>🗑️</button>
              </div>
            ))}
            <h3 style={{marginTop:20}}>Total: ₹{total}</h3>
            <button className="checkout" onClick={()=>{alert('Order placed successfully! Thank you for shopping with ShopKart.'); setCart([])}}>Checkout →</button>
          </>}
        </main>
      )}

      {/* PROFESSIONAL FOOTER */}
      <footer>
        <div className="footer-grid">
          <div><h3>SHOP<span style={{color:'#c9a24b'}}>KART</span></h3><p>Premium products at honest prices.</p></div>
          <div><b>Quick Links</b><p onClick={()=>setPage('home')}>Home</p><p onClick={()=>setPage('products')}>Products</p><p onClick={()=>setPage('about')}>About Us</p></div>
          <div><b>Support</b><p onClick={()=>setPage('contact')}>Contact Us</p><p>Shipping Policy</p><p>Return Policy</p></div>
          <div><b>Contact</b><p>support@shopkart.com</p><p>+91 98765 43210</p><p>Jagadhri, Haryana</p></div>
        </div>
        <hr style={{borderColor:'#333', margin:'20px 0'}}/>
        <p>© 2026 ShopKart. All Rights Reserved. | Privacy Policy | Terms of Service</p>
      </footer>
    </div>
  )
}
export default App