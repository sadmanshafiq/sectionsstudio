import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AutumnEdges, BrokenCircleFrame, CatMascot } from "../components/AutumnDecor";
import CartDrawer from "../components/CartDrawer";

export default function Home({ cart, addToCart, updateQty }) {
  const [products, setProducts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="hero-location">MELBOURNE, VIC</div>
        <h1 className="hero-title">SECTION§TUDIO</h1>

        <nav className="hero-nav" aria-label="Primary">
          <button className="nav-sm" onClick={() => setContactOpen(true)}>
            GET IN TOUCH
          </button>
          <Link className="nav-md" to="/works">
            HOW IT WORKS
          </Link>
          <a className="nav-lg" href="#products">
            PRODUCTS
          </a>
        </nav>

        <div className="checker-strip" />
      </header>

      {/* PRODUCTS TRAPEZOID + AUTUMN EDGES */}
      <section id="products" className="products-stage">
        <AutumnEdges />
        <Link to="/works" className="corner-mark" title="Peek behind the scenes (Works)">
          §
        </Link>

        <div className="trapezoid-patch">
          <div className="checker-strip" />
          <h2 className="products-heading">PRODUCTS</h2>

          <div className="products-grid">
            {products.map((p, idx) => (
              <article key={p.id} className="product-card">
                <BrokenCircleFrame seed={idx + 1} />
                <h3>{p.name}</h3>
                <div className="product-price">${(p.priceCents / 100).toFixed(2)} AUD</div>
                <p className="product-desc">{p.description}</p>
                <button
                  className="btn-pill"
                  onClick={() => {
                    addToCart(p);
                    setCartOpen(true);
                  }}
                >
                  + Add to Cart
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLACK CAT CART TRIGGER */}
      <button className="cat-button" onClick={() => setCartOpen(true)} aria-label="Open Cart">
        <CatMascot />
        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
      </button>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateQty}
      />

      {contactOpen && (
        <div className="modal-wrap" onClick={() => setContactOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginTop: 0, color: "var(--green)" }}>GET IN TOUCH</h2>
            <p>Custom print runs, colour requests, or Melbourne pickup—drop a note:</p>
            <p style={{ fontWeight: 700 }}>hello@sectionstudio.local</p>
            <button className="btn-pill" onClick={() => setContactOpen(false)}>
              Back to Studio
            </button>
          </div>
        </div>
      )}
    </>
  );
}
