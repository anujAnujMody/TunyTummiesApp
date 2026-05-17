import { render, fireEvent } from '@testing-library/react-native';
import { OTPInput } from './OTPInput';

describe('OTPInput', () => {
  it('renders 4 OTP boxes', () => {
    const { getAllByTestId } = render(
      <OTPInput value="" onChangeText={() => {}} onSubmit={() => {}} timeRemaining={120} formattedTime="02:00" isExpired={false} canResend={false} onResend={() => {}} />
    );
    expect(getAllByTestId('otp-box')).toHaveLength(4);
  });

  it('calls onChangeText when OTP changes', () => {
    const onChangeText = jest.fn();
    const { getByTestId } = render(
      <OTPInput value="" onChangeText={onChangeText} onSubmit={() => {}} timeRemaining={120} formattedTime="02:00" isExpired={false} canResend={false} onResend={() => {}} />
    );
    fireEvent.changeText(getByTestId('otp-input'), '1234');
    expect(onChangeText).toHaveBeenCalledWith('1234');
  });

  it('shows timer', () => {
    const { getByText } = render(
      <OTPInput value="" onChangeText={() => {}} onSubmit={() => {}} timeRemaining={120} formattedTime="02:00" isExpired={false} canResend={false} onResend={() => {}} />
    );
    expect(getByText(/02:00/)).toBeTruthy();
  });

  it('shows resend button when canResend is true', () => {
    const onResend = jest.fn();
    const { getByText } = render(
      <OTPInput value="" onChangeText={() => {}} onSubmit={() => {}} timeRemaining={0} formattedTime="00:00" isExpired={true} canResend={true} onResend={onResend} />
    );
    fireEvent.press(getByText('Resend OTP'));
    expect(onResend).toHaveBeenCalledTimes(1);
  });

  it('disables resend when canResend is false', () => {
    const onResend = jest.fn();
    const { getByText } = render(
      <OTPInput value="" onChangeText={() => {}} onSubmit={() => {}} timeRemaining={120} formattedTime="02:00" isExpired={false} canResend={false} onResend={onResend} />
    );
    fireEvent.press(getByText('Resend OTP'));
    expect(onResend).not.toHaveBeenCalled();
  });
});
