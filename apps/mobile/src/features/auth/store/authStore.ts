import { create } from 'zustand';
import type { Profile } from '@tiny-tummies/shared';
import type { ConfirmationResult } from 'firebase/auth';

interface AuthState {
  profile: Profile | null;
  confirmation: ConfirmationResult | null;
  isLoading: boolean;
  error: string | null;
  setProfile: (profile: Profile | null) => void;
  setConfirmation: (confirmation: ConfirmationResult | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  profile: null,
  confirmation: null,
  isLoading: false,
  error: null,
  setProfile: (profile) => set({ profile, error: null }),
  setConfirmation: (confirmation) => set({ confirmation }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  signOut: () => set({ profile: null, confirmation: null, error: null }),
}));
