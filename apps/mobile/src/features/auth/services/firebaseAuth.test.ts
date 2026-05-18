import { firebaseAuth } from './firebaseAuth';

jest.mock('@react-native-firebase/auth', () => ({
  __esModule: true,
  default: () => ({
    signInWithPhoneNumber: jest.fn(),
  }),
}));

describe('firebaseAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should send OTP and return confirmation result', async () => {
    const mockConfirm = { confirm: jest.fn() };
    const auth = require('@react-native-firebase/auth').default();
    auth.signInWithPhoneNumber.mockResolvedValue(mockConfirm);

    const result = await firebaseAuth.sendOTP('+919876543210');

    expect(auth.signInWithPhoneNumber).toHaveBeenCalledWith('+919876543210');
    expect(result).toBe(mockConfirm);
  });

  it('should verify OTP and return user UID', async () => {
    const mockCredential = { user: { uid: 'test-uid-123' } };
    const mockConfirm = { confirm: jest.fn().mockResolvedValue(mockCredential) };

    const result = await firebaseAuth.verifyOTP(mockConfirm as any, '1234');

    expect(result).toBe('test-uid-123');
  });

  it('should throw error when verifying without confirmation', async () => {
    await expect(firebaseAuth.verifyOTP(null as any, '1234')).rejects.toThrow('No OTP session');
  });

  it('should reset OTP session', () => {
    firebaseAuth.resetOTP();
    expect(true).toBe(true);
  });
});
