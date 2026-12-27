import { useState } from "react";
import ProductCard from "./ProductCard.jsx";

const products = [
  { name: "Tennis racket", price: 45, picture: "🎾", category: "Tennis" },
  { name: "Gymnastics ball", price: 10, picture: "🟣", category: "Gymnastics" },
  { name: "Basketball", price: 56, picture: "🏀", category: "Basketball" },
  { name: "Dance shoes", price: 100, picture: "🩰", category: "Dance" },
  { name: "Swimwear", price: 70, picture: "🩱", category: "Swimming" },
];

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>My Sports Shop</h1>
      <p>🛒 Cart: {count}</p>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.name}
            product={product}
            onAdd={() => setCount(count + 1)}
          />
        ))}
      </div>
    </>
  );
}

export default App;