import React, { useState, useEffect } from 'react';
import './Reporting.css';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function Reporting({ products = [], transactions = [] }) {
  const [reportType, setReportType] = useState('sales');
  const [reportData, setReportData] = useState([]);

  useEffect(() => {
    calculateReportData();
  }, [reportType, products, transactions]);

  const calculateReportData = () => {
    if (reportType === 'sales') {
      const salesData = {};
      transactions.forEach((t) => {
        if (t.type === 'sale') {
          salesData[t.productName] =
            (salesData[t.productName] || 0) + t.quantity;
        }
      });
      setReportData(
        Object.entries(salesData).map(([name, qty]) => ({ name, qty }))
      );
    } else if (reportType === 'inventory') {
      setReportData(
        products.map((p) => ({
          name: p.name,
          qty: p.quantity,
          minStockLevel: p.minStockLevel || 0,
        }))
      );
    }
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: reportType === 'sales' ? 'Top Selling Products' : 'Inventory Levels' },
    },
  };

  const chartData = {
    labels: reportData.map((d) => d.name),
    datasets:
      reportType === 'sales'
        ? [
          {
            label: 'Units Sold',
            data: reportData.map((d) => d.qty),
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1,
          },
        ]
        : [
          {
            label: 'Current Stock',
            data: reportData.map((d) => d.qty),
            backgroundColor: 'rgba(255, 99, 132, 0.6)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1,
          },
          {
            label: 'Minimum Stock Level',
            data: reportData.map((d) => d.minStockLevel),
            backgroundColor: 'rgba(255, 206, 86, 0.6)',
            borderColor: 'rgba(255, 206, 86, 1)',
            borderWidth: 1,
          },
        ],
  };

  return (
    <div className="reporting">
      <h2>Reporting</h2>
      <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
        <option value="sales">Sales Report</option>
        <option value="inventory">Inventory Report</option>
      </select>

      <div className="chart-container">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}

export default Reporting;
