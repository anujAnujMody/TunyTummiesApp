import { render, fireEvent } from '@testing-library/react-native';
import { PhoneInput } from './PhoneInput';

describe('PhoneInput', () => {
  it('renders with country code and placeholder', () => {
    const { getByText, getByPlaceholderText } = render(
      <PhoneInput value="" onChangeText={() => {}} onSubmit={() => {}} />
    );
    expect(getByText('+91')).toBeTruthy();
    expect(getByPlaceholderText('Enter mobile number')).toBeTruthy();
  });

  it('calls onChangeText when text changes', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = render(
      <PhoneInput value="" onChangeText={onChangeText} onSubmit={() => {}} />
    );
    fireEvent.changeText(getByPlaceholderText('Enter mobile number'), '9876543210');
    expect(onChangeText).toHaveBeenCalledWith('9876543210');
  });

  it('calls onSubmit when Continue button pressed', () => {
    const onSubmit = jest.fn();
    const { getByText } = render(
      <PhoneInput value="9876543210" onChangeText={() => {}} onSubmit={onSubmit} />
    );
    fireEvent.press(getByText('Continue'));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('disables button when phone is empty', () => {
    const onSubmit = jest.fn();
    const { getByText } = render(
      <PhoneInput value="" onChangeText={() => {}} onSubmit={onSubmit} />
    );
    fireEvent.press(getByText('Continue'));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows error message when error prop provided', () => {
    const { getByText } = render(
      <PhoneInput value="" onChangeText={() => {}} onSubmit={() => {}} error="Invalid number" />
    );
    expect(getByText('Invalid number')).toBeTruthy();
  });
});
