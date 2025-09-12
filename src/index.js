import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Refresh the page when inventory changes in localStorage
window.addEventListener("storage", (event) => {
  if (event.key === "allProducts") {
    window.location.reload();
  }
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
