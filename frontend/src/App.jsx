import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Works from "./pages/Works";
import CheckoutResult from "./pages/CheckoutResult";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function updateQty(id, delta) {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home cart={cart} addToCart={addToCart} updateQty={updateQty} />} />
        <Route path="/works" element={<Works />} />
        <Route path="/checkout/result" element={<CheckoutResult />} />
      </Routes>
    </BrowserRouter>
  );
}
