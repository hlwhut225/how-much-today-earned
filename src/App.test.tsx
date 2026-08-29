import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the product title', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: '今天赚了多少？' })).toBeInTheDocument();
});
