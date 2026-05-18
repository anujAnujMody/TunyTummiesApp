import { useCallback } from 'react';
import { useAuthStore } from '../store/authStore';
import { firebaseAuth } from '../services/firebaseAuth';
import { supabaseApi } from '@tiny-tummies/shared';

export function useAuth() {
  const { confirmation, setConfirmation, setProfile, setLoading, setError } = useAuthStore();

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
  }, [setLoading, setError, setConfirmation]);

  const verifyOTP = useCallback(async (otp: string) => {
    if (!confirmation) {
      setError('No OTP session found. Please try again.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const uid = await firebaseAuth.verifyOTP(confirmation, otp);
      // TODO: Fetch/create profile from Supabase
      // For now, set a default parent profile on success
      setProfile({
        id: uid,
        phone: confirmation.phoneNumber || '',
        email: null,
        full_name: 'Parent User',
        role: 'parent',
        referral_code: '',
        created_at: new Date().toISOString(),
      });
      setConfirmation(null);
    } catch (e: any) {
      setError(e.message || 'Invalid OTP');
      firebaseAuth.resetOTP();
    } finally {
      setLoading(false);
    }
  }, [confirmation, setLoading, setError, setProfile, setConfirmation]);

  return { confirmation, sendOTP, verifyOTP };
}
