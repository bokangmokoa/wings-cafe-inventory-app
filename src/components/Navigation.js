import React, { useMemo } from 'react';
import './Navigation.css';

function Navigation({ currentView, setCurrentView, transactions = [] }) {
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

  // Calculate today's transactions summary
  const todaySummary = useMemo(() => {
    const today = new Date().toDateString();
    const todayTransactions = transactions.filter(t =>
      t.type === 'sale' && new Date(t.date).toDateString() === today
    );

    const totalSales = todayTransactions.reduce((sum, t) => sum + (t.total || 0), 0);
    const transactionCount = todayTransactions.length;

    return { totalSales, transactionCount };
  }, [transactions]);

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
      <div className="navigation-summary">
        <div className="summary-item">
          <span className="summary-label">Today's Sales:</span>
          <span className="summary-value">M{todaySummary.totalSales.toFixed(2)}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Transactions:</span>
          <span className="summary-value">{todaySummary.transactionCount}</span>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;