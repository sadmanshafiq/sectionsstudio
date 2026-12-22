import { Link, useSearchParams } from "react-router-dom";

export default function CheckoutResult() {
  const [params] = useSearchParams();
  const orderId = params.get("order_id") || "N/A";
  const provider = params.get("provider") || "mock";
  const total = params.get("total");

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem" }}>
      <div className="modal-card" style={{ textAlign: "center" }}>
        <h1 style={{ color: "var(--green)", marginTop: 0 }}>ORDER CONFIRMED</h1>
        <p>Provider: <strong>{provider.toUpperCase()}</strong></p>
        <p>Reference: <code>{orderId}</code></p>
        {total && <p>Total: <strong>${(Number(total) / 100).toFixed(2)} AUD</strong></p>}
        <Link to="/" className="btn-pill" style={{ textDecoration: "none", display: "inline-block", marginTop: "1rem" }}>
          Back to SECTION§TUDIO
        </Link>
      </div>
    </main>
  );
}
