export * from './types';
export { supabase, supabaseApi } from './api/supabase';

export const APP_CONFIG = {
  SKIP_DEADLINE_DEFAULT: '00:00', // 12 AM
  REFERRAL_ENABLED: false, // Feature flag
  REFERRAL_REWARD_SCHOOL: 100, // ₹100
  REFERRAL_REWARD_KID: 50, // ₹50
} as const;
