import React, { useState, useEffect, useCallback } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Product from './components/Product';
import StockManagement from './components/StockManagement';
import Sales from './components/Sales';
import Inventory from './components/Inventory';
import Customer from './components/Customer';
import Reporting from './components/Reporting';
import Footer from './components/Footer';
import './App.css';

const initialProducts = [
  {
    id: 1,
    name: 'Coffee',
    description: 'Premium Arabica coffee beans',
    category: 'Beverages',
    price: 15.99,
    quantity: 50,
    minStockLevel: 10,
    image: '/images/coffee.jpg',
  },
  {
    id: 2,
    name: 'Sandwich',
    description: 'Fresh chicken sandwich',
    category: 'Food',
    price: 15.50,
    quantity: 25,
    minStockLevel: 5,
    image: '/images/sandwich.jpg',
  },
  {
    id: 3,
    name: 'Lunch_plate',
    description: 'Pap, chicken and veges',
    category: 'Lunch',
    price: 24.75,
    quantity: 15,
    minStockLevel: 3,
    image: '/images/lunch_plate.jpg',
  },
  {
    id: 4,
    name: 'Juice',
    description: 'Fresh orange juice',
    category: 'Beverages',
    price: 3.25,
    quantity: 30,
    minStockLevel: 8,
    image: '/images/juice.jpg'
  },
  {
    id: 5,
    name: 'Salad',
    description: 'Garden fresh salad',
    category: 'Food',
    price: 7.25,
    quantity: 18,
    minStockLevel: 4,
    image: '/images/salad.jpg'
  }
];

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Load data from localStorage on component mount or use initial products and transactions
  useEffect(() => {
    const savedProducts = localStorage.getItem('inventoryProducts');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      // Use initial products if nothing in localStorage
      setProducts(initialProducts);
      localStorage.setItem('inventoryProducts', JSON.stringify(initialProducts));
    }

    const savedTransactions = localStorage.getItem('inventoryTransactions');
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    } else {
      // Start with empty transactions array
      setTransactions([]);
    }
  }, []); // Removed initialProducts from dependency array since it's now constant

  // Save data to localStorage whenever products or transactions change
  useEffect(() => {
    localStorage.setItem('inventoryProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('inventoryTransactions', JSON.stringify(transactions));
  }, [transactions]);

  const addProduct = (newProduct) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(product => product.id !== productId));
  };

  const updateStock = useCallback((productId, adjustment) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === productId
          ? { ...product, quantity: Math.max(0, product.quantity + adjustment) }
          : product
      )
    );
  }, []);

  // Function to record a transaction
  const recordTransaction = (transaction) => {
    setTransactions(prev => [...prev, transaction]);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard initialProducts={initialProducts} customProducts={products} />;
      case 'products':
        return (
          <Product
            products={products}
            addProduct={addProduct}
            updateProduct={updateProduct}
            deleteProduct={deleteProduct}
          />
        );
      case 'stock':
        return (
          <StockManagement
            products={products}
            updateStock={updateStock}
          />
        );
      case 'sales':
        return (
          <Sales
            products={initialProducts}
            recordTransaction={recordTransaction}
            updateStock={updateStock}
          />
        );
      case 'inventory':
        return <Inventory />;
      case 'customers':
        return <Customer />;
      case 'reporting':
        return <Reporting products={products} transactions={transactions} />;
      default:
        return <Dashboard initialProducts={initialProducts} customProducts={products} />;
    }
  };

  return (
    <div className="app">
      <Navigation currentView={currentView} setCurrentView={setCurrentView} transactions={transactions} />
      <main className="main-content">
        {renderCurrentView()}
      </main>
      <Footer />
    </div>
  );
}

export default App;