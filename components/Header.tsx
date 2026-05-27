
"use client";
import { useCart } from "@/store/cart";

export default function Header() {
  const items = useCart((s) => s.items);

  return (
    <header style={{
      display:'flex',
      justifyContent:'space-between',
      padding:'20px',
      borderBottom:'1px solid #222'
    }}>
      <a href="/">ÉTOILE PRO</a>
      <nav style={{display:'flex', gap:15}}>
        <a href="/menu">Menu</a>
        <a href="/booking">Booking</a>
        <a href="/checkout">Checkout ({items.length})</a>
      </nav>
    </header>
  );
}
