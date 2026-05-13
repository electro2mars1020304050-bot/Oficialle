import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);

  const games = [
    { id: 1, name: "Elden Ring", price: 35 },
    { id: 2, name: "GTA V", price: 15 },
    { id: 3, name: "The Witcher 3", price: 22 }
  ];

  const addToCart = (game) => setCart([...cart, game]);

  const total = cart.reduce((s, i) => s + i.price, 0);

  return (
    <div style={{ padding: 20 }}>
      <h1>Gaming Store</h1>

      {games.map(g => (
        <div key={g.id}>
          {g.name} - ${g.price}
          <button onClick={() => addToCart(g)}>Add</button>
        </div>
      ))}

      <h2>Cart: {cart.length}</h2>
      <p>Total: ${total}</p>
    </div>
  );
}
