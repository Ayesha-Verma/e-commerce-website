import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Classic White Sneakers', price: 2499, old: 3999, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', tag: 'Bestseller' },
  { id: 2, name: 'Minimal Leather Handbag', price: 3499, old: 5999, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500', tag: 'New' },
  { id: 3, name: 'Elegant Gold Watch', price: 4999, old: 7999, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', tag: 'Premium' },
  { id: 4, name: 'Black Sunglasses', price: 1299, old: 1999, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500', tag: '' },
  { id: 5, name: 'Denim Jacket', price: 2999, old: 4499, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500', tag: 'Trending' },
  { id: 6, name: 'White Headphones', price: 3999, old: 5999, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', tag: '' },
  { id: 7, name: 'Luxury Perfume', price: 1999, old: 2999, img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500', tag: 'New' },
  { id: 8, name: 'Classic T-Shirt', price: 899, old: 1499, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', tag: '' },
]

function App() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  const add = (p) => {
    const found = cart.find(i => i.id === p.id)
    if (found) setCart(cart.map(i => i.id === p.id ? {...i, qty: i.qty+1} : i))
    else setCart([...cart, {...p, qty: 1}])
  }

  return (
    <div>
      <header className="header">
        <h1>SHOP<span>KART</span></h1>
        <input placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)} />
        <button className="cart-btn" onClick={()=>setShowCart(true)}>🛒 Cart ({cart.reduce((s,i)=>s+i.qty,0)})</button>
      </header>

      <section className="hero">
        <p className="hero-small">NEW COLLECTION 2026</p>
        <h2>Luxury, Made<br/>Simple.</h2>
        <p className="hero-sub">Premium products. Honest prices. Delivered to you.</p>
        <button className="hero-btn" onClick={()=>window.scrollTo({top:600, behavior:'smooth'})}>Shop Now →</button>
      </section>

      <main>
        <h3 className="section-title">Shop Bestsellers</h3>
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
      </main>

      <footer>© 2026 ShopKart • Made with ❤️ by Aashi</footer>

      {showCart && (
        <div className="cart-overlay">
          <div className="cart-box">
            <h3>Your Cart <button className="close" onClick={()=>setShowCart(false)}>✕</button></h3>
            {cart.length===0 ? <p style={{padding:20}}>Your cart is empty 🛒</p> :
            <>
              {cart.map(i=>(
                <div className="cart-item" key={i.id}>
                  <img src={i.img} /><div><b>{i.name}</b><p>₹{i.price} x {i.qty}</p></div>
                  <button onClick={()=>setCart(cart.filter(c=>c.id!==i.id))}>🗑️</button>
                </div>
              ))}
              <h3 style={{padding:'0 20px'}}>Total: ₹{total}</h3>
              <button className="checkout" onClick={()=>alert('Order placed! Thank you ❤️')}>Checkout →</button>
            </>}
          </div>
        </div>
      )}
    </div>
  )
}
export default App