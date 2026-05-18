import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';

let confirmationResult: FirebaseAuthTypes.ConfirmationResult | null = null;

export const firebaseAuth = {
  async sendOTP(phone: string): Promise<FirebaseAuthTypes.ConfirmationResult> {
    confirmationResult = await auth().signInWithPhoneNumber(phone);
    return confirmationResult;
  },

  async verifyOTP(confirmation: FirebaseAuthTypes.ConfirmationResult, otp: string): Promise<string> {
    if (!confirmation) throw new Error('No OTP session');
    const credential = await confirmation.confirm(otp);
    return credential.user.uid;
  },

  resetOTP(): void {
    confirmationResult = null;
  },
};
