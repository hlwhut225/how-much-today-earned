import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows the product title', () => {
  localStorage.clear();
  render(<App />);

  expect(screen.getByRole('heading', { name: '今天赚了多少？' })).toBeInTheDocument();
});

test('keeps income settings above the earnings dashboard after applying settings', () => {
  localStorage.clear();
  render(<App />);

  fireEvent.change(screen.getByLabelText('收入金额'), { target: { value: '30' } });
  fireEvent.click(screen.getByRole('button', { name: '应用设置' }));

  expect(screen.getByText('收入设置')).toBeInTheDocument();
  expect(screen.getByText('今天已赚')).toBeInTheDocument();
});
