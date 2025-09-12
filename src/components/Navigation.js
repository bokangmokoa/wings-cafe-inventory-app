import React from 'react';
import './Navigation.css';

function Navigation({ currentView, setCurrentView }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'products', label: 'Product Management' },
    { id: 'stock', label: 'Stock Management' },
    { id: 'sales', label: 'Sales' },
    { id: 'reporting', label: 'Reporting' },
  ];

  const handleNavClick = (itemId) => {
    setCurrentView(itemId);
  };

  return (
    <nav className="top-navigation">
      <div className="top-navigation-header">
        <h2>Wings Cafe Inventory</h2>
      </div>
      <ul className="top-navigation-menu">
        {menuItems.map(item => (
          <li key={item.id}>
            <button
              className={currentView === item.id ? 'active' : ''}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navigation;