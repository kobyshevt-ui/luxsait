
"use client";
import { useState } from "react";

const tables = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  seats: Math.floor(Math.random() * 6) + 2
}));

export default function Booking() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{padding:40}}>
      <h1>Book a Table</h1>

      <svg width="400" height="300" style={{border:'1px solid #333'}}>
        {tables.map((t, i) => (
          <circle
            key={t.id}
            cx={50 + i * 45}
            cy={120}
            r={18}
            fill={selected === t.id ? "gold" : "#444"}
            onClick={() => setSelected(t.id)}
          />
        ))}
      </svg>

      <p>Selected table: {selected}</p>
    </div>
  );
}
