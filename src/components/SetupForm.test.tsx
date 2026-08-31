import { fireEvent, render, screen } from '@testing-library/react';
import { SetupForm } from './SetupForm';

test('submits a valid hourly configuration', () => {
  const onSave = vi.fn();
  render(<SetupForm onSave={onSave} />);
  fireEvent.change(screen.getByLabelText('收入金额'), { target: { value: '30' } });
  fireEvent.click(screen.getByRole('button', { name: '应用设置' }));
  expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ amount: 30, payType: 'hourly' }));
});
