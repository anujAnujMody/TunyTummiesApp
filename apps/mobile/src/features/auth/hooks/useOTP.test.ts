import { renderHook, act } from '@testing-library/react-native';
import { useOTP } from './useOTP';

jest.useFakeTimers();

describe('useOTP', () => {
  beforeEach(() => {
    jest.clearAllTimers();
  });

  it('should start with full expiry time', () => {
    const { result } = renderHook(() => useOTP({ expirySeconds: 120 }));
    expect(result.current.timeRemaining).toBe(120);
  });

  it('should decrement timer every second', () => {
    const { result } = renderHook(() => useOTP({ expirySeconds: 120 }));
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(result.current.timeRemaining).toBe(119);
  });

  it('should stop at zero', () => {
    const { result } = renderHook(() => useOTP({ expirySeconds: 5 }));
    act(() => {
      jest.advanceTimersByTime(6000);
    });
    expect(result.current.timeRemaining).toBe(0);
    expect(result.current.isExpired).toBe(true);
  });

  it('should have resend cooldown', () => {
    const { result } = renderHook(() => useOTP({ expirySeconds: 120, resendCooldown: 30 }));
    expect(result.current.canResend).toBe(false);
    act(() => {
      jest.advanceTimersByTime(30000);
    });
    expect(result.current.canResend).toBe(true);
  });

  it('should format time as MM:SS', () => {
    const { result } = renderHook(() => useOTP({ expirySeconds: 125 }));
    expect(result.current.formattedTime).toBe('02:05');
  });
});
