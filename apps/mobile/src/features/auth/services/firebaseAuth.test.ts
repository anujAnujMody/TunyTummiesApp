import { firebaseAuth } from './firebaseAuth';

jest.mock('firebase/app', () => ({
  initializeApp: jest.fn(() => ({})),
}));

jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  signInWithPhoneNumber: jest.fn(),
}));

describe('firebaseAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should send OTP and return confirmation result', async () => {
    const mockConfirm = { confirm: jest.fn() };
    (require('firebase/auth').signInWithPhoneNumber as jest.Mock).mockResolvedValue(mockConfirm);

    const result = await firebaseAuth.sendOTP('+919876543210');

    expect(result).toBe(mockConfirm);
  });

  it('should verify OTP and return user UID', async () => {
    const mockCredential = { user: { uid: 'test-uid-123' } };
    const mockConfirm = { confirm: jest.fn().mockResolvedValue(mockCredential), verificationId: 'test-id' };

    const result = await firebaseAuth.verifyOTP(mockConfirm, '1234');

    expect(result).toBe('test-uid-123');
  });

  it('should throw error when verifying without confirmation', async () => {
    await expect(firebaseAuth.verifyOTP(null as any, '1234')).rejects.toThrow('No OTP session');
  });

  it('should reset OTP session', () => {
    firebaseAuth.resetOTP();
    // Should not throw
    expect(true).toBe(true);
  });
});
