import { useState } from "react";

export default function CartDrawer({ open, onClose, cart, onUpdateQty }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);

  async function handleCheckout() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: window.location.origin,
          items: cart.map((c) => ({ productId: c.id, quantity: c.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0, color: "var(--green)" }}>YOUR CART</h2>
          <button className="btn-pill" onClick={onClose}>Close</button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", marginTop: "1.5rem" }}>
          {cart.length === 0 ? (
            <p>Nothing in here yet. Pick a print from the green patch!</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.8rem 0",
                  borderBottom: "1px dashed #999",
                }}
              >
                <div>
                  <strong>{item.name}</strong>
                  <div style={{ fontSize: "0.85rem", opacity: 0.75 }}>
                    ${(item.priceCents / 100).toFixed(2)} AUD
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                  <button className="btn-pill" onClick={() => onUpdateQty(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="btn-pill" onClick={() => onUpdateQty(item.id, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {error && <p style={{ color: "crimson", fontWeight: 700 }}>{error}</p>}

        <div style={{ borderTop: "2px solid var(--green)", paddingTop: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, marginBottom: "1rem" }}>
            <span>Subtotal</span>
            <span>${(subtotal / 100).toFixed(2)} AUD</span>
          </div>
          <button
            className="btn-pill"
            style={{ width: "100%", padding: "0.8rem", background: "var(--green)", color: "var(--cream)" }}
            disabled={cart.length === 0 || loading}
            onClick={handleCheckout}
          >
            {loading ? "Starting checkout..." : "Checkout"}
          </button>
        </div>
      </aside>
    </div>
  );
}
