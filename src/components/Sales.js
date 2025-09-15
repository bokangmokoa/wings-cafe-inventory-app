import React, { useState, useMemo } from 'react';
import './Sales.css';

function Sales({ products, recordTransaction, updateStock }) {
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [discount, setDiscount] = useState(0);

  // Add product to cart
  const addToCart = (product) => {
    if (product.quantity <= 0) return;

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Update cart item quantity
  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Calculate cart totals
  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = (subtotal * discount) / 100;
    const total = subtotal - discountAmount;
    return { subtotal, discountAmount, total };
  }, [cart, discount]);

  // Handle checkout
  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Record transactions for each cart item
    cart.forEach(item => {
      const transaction = {
        id: Date.now() + Math.random(),
        date: new Date().toISOString(),
        type: 'sale',
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price,
        total: item.price * item.quantity,
        customerName,
        customerPhone,
        paymentMethod,
        discount: discount
      };
      recordTransaction(transaction);

      // Update stock
      updateStock(item.id, -item.quantity);
    });

    // Clear cart and form
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setDiscount(0);
    setPaymentMethod('cash');

    alert('Sale completed successfully!');
  };

  return (
    <div className="sales-module">
      <h2>Sales</h2>

      {/* Sales Stats */}
      <div className="sales-stats">
        <div className="stat-card">
          <h3>Total Sales Today</h3>
          <p className="stat-number">M{cartTotals.total.toFixed(2)}</p>
        </div>
        <div className="stat-card">
          <h3>Items in Cart</h3>
          <p className="stat-number">{cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
        </div>
        <div className="stat-card">
          <h3>Products Available</h3>
          <p className="stat-number">{products.filter(p => p.quantity > 0).length}</p>
        </div>
      </div>

      {/* Main Sales Container */}
      <div className="sales-container">
        {/* Products Section */}
        <div className="products-section">
          <h3>Available Products</h3>
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p>{product.description}</p>
                  <p className="product-price">M{product.price.toFixed(2)}</p>
                  <p className="product-stock">Stock: {product.quantity}</p>
                </div>
                <button
                  onClick={() => addToCart(product)}
                  disabled={product.quantity <= 0}
                  className={product.quantity <= 0 ? 'out-of-stock' : ''}
                >
                  {product.quantity <= 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div className="cart-section">
          <h3>Shopping Cart</h3>

          {/* Customer Info */}
          <div className="customer-info">
            <h4>Customer Information</h4>
            <div className="form-group">
              <input
                type="text"
                placeholder="Customer Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <input
                type="tel"
                placeholder="Phone Number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
            </div>
          </div>

          {/* Cart Items */}
          {cart.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty</p>
            </div>
          ) : (
            <>
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(item => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>
                        <div className="quantity-controls">
                          <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>+</button>
                        </div>
                      </td>
                      <td>M{item.price.toFixed(2)}</td>
                      <td>M{(item.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Cart Summary */}
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>M{cartTotals.subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Discount ({discount}%):</span>
                  <span>-M{cartTotals.discountAmount.toFixed(2)}</span>
                </div>
                <div className="discount-control">
                  <label>Discount %:</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={discount}
                    onChange={(e) => setDiscount(Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)))}
                  />
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>M{cartTotals.total.toFixed(2)}</span>
                </div>

                <div className="payment-method">
                  <label>Payment Method:</label>
                  <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    <option value="cash">Cash</option>
                    <option value="card">Card</option>
                    <option value="mobile">Mobile Money</option>
                  </select>
                </div>

                <button className="checkout-btn" onClick={handleCheckout}>
                  Complete Sale
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Sales;
