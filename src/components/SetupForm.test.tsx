import { fireEvent, render, screen } from '@testing-library/react';
import { SetupForm } from './SetupForm';

test('submits a valid hourly configuration', () => {
  const onSave = vi.fn();
  render(<SetupForm onSave={onSave} />);
  fireEvent.change(screen.getByLabelText('收入金额'), { target: { value: '30' } });
  fireEvent.click(screen.getByRole('button', { name: '应用设置' }));
  expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ amount: 30, payType: 'hourly' }));
});

test('offers mainstream currencies in a select with USD as the default', () => {
  render(<SetupForm onSave={vi.fn()} />);

  const currency = screen.getByLabelText('币种');
  expect(currency.tagName).toBe('SELECT');
  expect(currency).toHaveValue('USD');
  expect(screen.getByRole('option', { name: '英镑 GBP' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: '人民币 CNY' })).toBeInTheDocument();
});
