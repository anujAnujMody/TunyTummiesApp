import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let confirmationResult: ConfirmationResult | null = null;

export const firebaseAuth = {
  async sendOTP(phone: string): Promise<ConfirmationResult> {
    confirmationResult = await signInWithPhoneNumber(auth, phone);
    return confirmationResult;
  },

  async verifyOTP(confirmation: ConfirmationResult, otp: string): Promise<string> {
    if (!confirmation) throw new Error('No OTP session');
    const credential = await confirmation.confirm(otp);
    return credential.user.uid;
  },

  resetOTP(): void {
    confirmationResult = null;
  },
};
