import { render, fireEvent } from '@testing-library/react-native';
import { Input } from './Input';

describe('Input', () => {
  it('renders with placeholder', () => {
    const { getByPlaceholderText } = render(<Input value="" onChangeText={() => {}} placeholder="Enter text" />);
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('calls onChangeText when text changes', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = render(<Input value="" onChangeText={onChangeText} placeholder="Enter text" />);
    fireEvent.changeText(getByPlaceholderText('Enter text'), 'hello');
    expect(onChangeText).toHaveBeenCalledWith('hello');
  });

  it('shows error message when error prop provided', () => {
    const { getByText } = render(<Input value="" onChangeText={() => {}} placeholder="Enter text" error="Required" />);
    expect(getByText('Required')).toBeTruthy();
  });

  it('is disabled when disabled prop is true', () => {
    const onChangeText = jest.fn();
    const { getByPlaceholderText } = render(<Input value="" onChangeText={onChangeText} placeholder="Enter text" disabled />);
    fireEvent.changeText(getByPlaceholderText('Enter text'), 'hello');
    expect(onChangeText).not.toHaveBeenCalled();
  });
});
