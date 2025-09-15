import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Wings Cafe Inventory header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Wings Cafe Inventory/i);
  expect(headerElement).toBeInTheDocument();
});
