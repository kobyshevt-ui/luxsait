
"use client";
import { useCart } from "@/store/cart";

const dishes = [
  { id: 1, name: "Truffle Pasta", price: 42 },
  { id: 2, name: "Wagyu Steak", price: 89 },
  { id: 3, name: "Oyster Set", price: 55 }
];

export default function Menu() {
  const add = useCart((s) => s.addItem);

  return (
    <div style={{padding:40}}>
      <h1>Menu</h1>

      {dishes.map(d => (
        <div key={d.id} style={{
          padding:20,
          border:'1px solid #222',
          marginBottom:10
        }}>
          <h3>{d.name}</h3>
          <p>{d.price}€</p>
          <button onClick={() => add(d)}>Add</button>
        </div>
      ))}
    </div>
  );
}
