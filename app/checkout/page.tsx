
"use client";
import { useCart } from "@/store/cart";

export default function Checkout() {
  const items = useCart((s) => s.items);

  return (
    <div style={{padding:40}}>
      <h1>Checkout</h1>

      {items.map((i, idx) => (
        <div key={idx}>{i.name} - {i.price}€</div>
      ))}

      <button onClick={() => alert("Order placed!")}>
        Pay now
      </button>
    </div>
  );
}
