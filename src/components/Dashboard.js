import React from 'react';
import './Dashboard.css';

function Dashboard({ initialProducts, customProducts }) {
  const products = customProducts.length > 0 ? customProducts : initialProducts;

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
