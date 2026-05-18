import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useAuth } from './useAuth';
import { useAuthStore } from '../store/authStore';
import { firebaseAuth } from '../services/firebaseAuth';
import { supabaseApi } from '@tiny-tummies/shared';

jest.mock('../store/authStore', () => ({
  useAuthStore: jest.fn(),
}));

jest.mock('../services/firebaseAuth', () => ({
  firebaseAuth: {
    sendOTP: jest.fn(),
    verifyOTP: jest.fn(),
    resetOTP: jest.fn(),
  },
}));

jest.mock('@tiny-tummies/shared', () => ({
  supabaseApi: {
    getProfile: jest.fn(),
  },
}));

describe('useAuth', () => {
  const mockSetProfile = jest.fn();
  const mockSetLoading = jest.fn();
  const mockSetError = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthStore as unknown as jest.Mock).mockReturnValue({
      setProfile: mockSetProfile,
      setLoading: mockSetLoading,
      setError: mockSetError,
    });
  });

  it('should send OTP successfully', async () => {
    const mockConfirm = { confirm: jest.fn(), verificationId: 'test-id' };
    (firebaseAuth.sendOTP as jest.Mock).mockResolvedValue(mockConfirm);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.sendOTP('+919876543210');
    });

    expect(firebaseAuth.sendOTP).toHaveBeenCalledWith('+919876543210');
    expect(mockSetLoading).toHaveBeenCalledWith(true);
    expect(mockSetLoading).toHaveBeenCalledWith(false);
    expect(result.current.confirmation).toBe(mockConfirm);
  });

  it('should handle send OTP error', async () => {
    (firebaseAuth.sendOTP as jest.Mock).mockRejectedValue(new Error('Invalid phone'));

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.sendOTP('invalid');
    });

    expect(mockSetError).toHaveBeenCalledWith('Invalid phone');
  });

  it('should verify OTP and fetch profile', async () => {
    const mockConfirm = { confirm: jest.fn(), verificationId: 'test-id' };
    const mockProfile = { id: 'uid-123', phone: '+919876543210', role: 'parent', email: null, full_name: 'Test', referral_code: 'ABC', created_at: '2026-01-01' };
    (firebaseAuth.verifyOTP as jest.Mock).mockResolvedValue('uid-123');
    (supabaseApi.getProfile as jest.Mock).mockResolvedValue(mockProfile);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.verifyOTP(mockConfirm, '1234');
    });

    expect(firebaseAuth.verifyOTP).toHaveBeenCalledWith(mockConfirm, '1234');
    expect(supabaseApi.getProfile).toHaveBeenCalledWith('uid-123');
    expect(mockSetProfile).toHaveBeenCalledWith(mockProfile);
  });

  it('should handle verify OTP error', async () => {
    const mockConfirm = { confirm: jest.fn(), verificationId: 'test-id' };
    (firebaseAuth.verifyOTP as jest.Mock).mockRejectedValue(new Error('Invalid OTP'));

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.verifyOTP(mockConfirm, '0000');
    });

    expect(mockSetError).toHaveBeenCalledWith('Invalid OTP');
    expect(firebaseAuth.resetOTP).toHaveBeenCalled();
  });
});
