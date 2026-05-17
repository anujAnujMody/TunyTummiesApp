import { useState, useEffect, useCallback } from 'react';

interface UseOTPOptions {
  expirySeconds: number;
  resendCooldown?: number;
}

export function useOTP({ expirySeconds, resendCooldown = 30 }: UseOTPOptions) {
  const [timeRemaining, setTimeRemaining] = useState(expirySeconds);
  const [resendTimer, setResendTimer] = useState(resendCooldown);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => Math.max(0, prev - 1));
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const resetResend = useCallback(() => {
    setResendTimer(resendCooldown);
  }, [resendCooldown]);

  return {
    timeRemaining,
    isExpired: timeRemaining === 0,
    canResend: resendTimer === 0,
    resendTimer,
    formattedTime: `${String(Math.floor(timeRemaining / 60)).padStart(2, '0')}:${String(timeRemaining % 60).padStart(2, '0')}`,
    resetResend,
  };
}
