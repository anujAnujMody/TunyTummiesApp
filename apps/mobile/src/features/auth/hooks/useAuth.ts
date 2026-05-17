import { useState, useCallback } from 'react';
import { ConfirmationResult } from 'firebase/auth';
import { useAuthStore } from '../store/authStore';
import { firebaseAuth } from '../services/firebaseAuth';
import { supabaseApi } from '@tiny-tummies/shared';

export function useAuth() {
  const { setProfile, setLoading, setError } = useAuthStore();
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);

  const sendOTP = useCallback(async (phone: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await firebaseAuth.sendOTP(phone);
      setConfirmation(result);
    } catch (e: any) {
      setError(e.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError]);

  const verifyOTP = useCallback(async (confirm: ConfirmationResult, otp: string) => {
    setLoading(true);
    setError(null);
    try {
      const uid = await firebaseAuth.verifyOTP(confirm, otp);
      const profile = await supabaseApi.getProfile(uid);
      if (profile) {
        setProfile(profile);
      } else {
        setError('Profile not found. Please contact support.');
      }
    } catch (e: any) {
      setError(e.message || 'Invalid OTP');
      firebaseAuth.resetOTP();
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setProfile]);

  return { confirmation, sendOTP, verifyOTP };
}
