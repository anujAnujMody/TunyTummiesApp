import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { VerifyScreen } from './VerifyScreen';

const mockVerifyOTP = jest.fn().mockResolvedValue(undefined);

jest.mock('../hooks/useAuth', () => ({
  useAuth: () => ({
    confirmation: { confirm: jest.fn() },
    sendOTP: jest.fn(),
    verifyOTP: mockVerifyOTP,
  }),
}));

jest.mock('../hooks/useOTP', () => ({
  useOTP: () => ({
    timeRemaining: 120,
    formattedTime: '02:00',
    isExpired: false,
    canResend: false,
    resetResend: jest.fn(),
  }),
}));

jest.mock('../store/authStore', () => ({
  useAuthStore: () => ({
    profile: null,
    isLoading: false,
    error: null,
  }),
}));

describe('VerifyScreen', () => {
  beforeEach(() => {
    mockVerifyOTP.mockClear();
  });

  it('renders OTP input and timer', () => {
    const { getByText, getAllByTestId } = render(<VerifyScreen />);
    expect(getByText('Verify your number')).toBeTruthy();
    expect(getAllByTestId('otp-box')).toHaveLength(4);
  });

  it('calls verifyOTP when Verify pressed with complete OTP', async () => {
    const { getByTestId, getByText } = render(<VerifyScreen />);
    fireEvent.changeText(getByTestId('otp-input'), '1234');
    fireEvent.press(getByText('Verify'));

    await waitFor(() => {
      expect(mockVerifyOTP).toHaveBeenCalled();
    });
  });
});
