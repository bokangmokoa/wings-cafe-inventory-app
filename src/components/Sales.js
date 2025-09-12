import React, { useState } from "react";
import "./Sales.css";

function Sales({ products = [], updateProduct }) {
  const [selected, setSelected] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const handleSale = (e) => {
    e.preventDefault();
    const product = products.find((p) => p.id === parseInt(selected));
    if (!product) return;

    if (quantity > product.quantity) {
      setMessage("❌ Not enough stock");
      return;
    }

    // Deduct stock
    const updated = { ...product, quantity: product.quantity - quantity };
    updateProduct(updated);

    // Save sale record
    const newSale = {
      productId: product.id,
      productName: product.name,
      quantity,
      date: new Date().toISOString(),
    };

    const existingSales = JSON.parse(localStorage.getItem("sales")) || [];
    localStorage.setItem("sales", JSON.stringify([...existingSales, newSale]));

    // Reset form + show message
    setMessage(`✅ Sold ${quantity} of ${product.name}`);
    setSelected("");
    setQuantity(1);
  };

  return (
    <div className="sales">
      <h2>Sales</h2>
      <form onSubmit={handleSale}>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          required
        >
          <option value="">Select product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.quantity} left)
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(+e.target.value)}
        />

        <button type="submit">Sell</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Sales;
