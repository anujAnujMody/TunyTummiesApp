import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { LoginScreen } from './LoginScreen';

const mockSendOTP = jest.fn().mockResolvedValue(undefined);

jest.mock('../hooks/useAuth', () => ({
  useAuth: () => ({
    confirmation: null,
    sendOTP: mockSendOTP,
    verifyOTP: jest.fn(),
  }),
}));

jest.mock('../store/authStore', () => ({
  useAuthStore: () => ({
    profile: null,
    isLoading: false,
    error: null,
  }),
}));

describe('LoginScreen', () => {
  beforeEach(() => {
    mockSendOTP.mockClear();
  });

  it('renders phone input and trust badges', () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    expect(getByPlaceholderText('Enter mobile number')).toBeTruthy();
    expect(getByText('Fresh meals made with care')).toBeTruthy();
  });

  it('calls sendOTP when Continue pressed with valid phone', async () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);
    fireEvent.changeText(getByPlaceholderText('Enter mobile number'), '9876543210');
    fireEvent.press(getByText('Continue'));

    await waitFor(() => {
      expect(mockSendOTP).toHaveBeenCalledWith('+919876543210');
    });
  });
});
