import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem("products");
      if (savedProducts) {
        const parsed = JSON.parse(savedProducts);
        setProducts(Array.isArray(parsed) ? parsed : []);
      } else {
        setProducts([]);
      }
    } catch {
      setProducts([]);
    }
  }, []);

  // Sync with changes from Sales.js (localStorage updates)
  useEffect(() => {
    const syncProducts = () => {
      const savedProducts = JSON.parse(localStorage.getItem("products")) || [];
      setProducts(savedProducts);
    };

    window.addEventListener("storage", syncProducts);
    return () => window.removeEventListener("storage", syncProducts);
  }, []);

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      {/* Stats Section */}
      <div className="stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{products.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Inventory Value</h3>
          <p>
            M{products.reduce((sum, p) => sum + p.price * p.quantity, 0).toFixed(2)}
          </p>
        </div>
        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <p>{products.filter(p => p.quantity <= p.minStockLevel).length}</p>
        </div>
      </div>

      {/* Products Gallery */}
      <h2>Products Gallery</h2>
      <div className="products-gallery">
        {products.map(product => (
          <div key={product.id} className="product-card">
            {product.image && (
              <img src={product.image} alt={product.name} className="product-image" />
            )}
            <h4>{product.name}</h4>
            <p>Price: M{product.price}</p>
            <p>Stock: {product.quantity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
