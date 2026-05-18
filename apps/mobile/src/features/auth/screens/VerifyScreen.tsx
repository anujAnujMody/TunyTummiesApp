import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { OTPInput } from '../components/OTPInput';
import { useAuth } from '../hooks/useAuth';
import { useOTP } from '../hooks/useOTP';
import { useAuthStore } from '../store/authStore';
import { colors, typography, spacing } from '../../../shared/theme';

export function VerifyScreen() {
  const router = useRouter();
  const { verifyOTP } = useAuth();
  const { isLoading, error, profile } = useAuthStore();
  const [otp, setOtp] = useState('');
  const { timeRemaining, formattedTime, isExpired, canResend, resetResend } = useOTP({
    expirySeconds: 120,
    resendCooldown: 30,
  });

  useEffect(() => {
    if (profile) {
      if (profile.role === 'admin') {
        router.replace('/(admin)');
      } else {
        router.replace('/(parent)');
      }
    }
  }, [profile, router]);

  const handleSubmit = async () => {
    await verifyOTP(otp);
  };

  const handleResend = async () => {
    resetResend();
    setOtp('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.logo}>Tiny Tummies</Text>
        <Text style={styles.tagline}>Healthy meals for happy tummies</Text>
      </View>

      <View style={styles.card}>
        {error && <Text style={styles.errorText} testID="auth-error">{error}</Text>}
        <OTPInput
          value={otp}
          onChangeText={setOtp}
          onSubmit={handleSubmit}
          timeRemaining={timeRemaining}
          formattedTime={formattedTime}
          isExpired={isExpired}
          canResend={canResend}
          onResend={handleResend}
          loading={isLoading}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: spacing.xl },
  logo: { fontSize: 36, fontWeight: typography.weights.bold as any, color: colors.primary },
  tagline: { fontSize: typography.sizes.caption, color: colors.textDark, marginTop: spacing.xs },
  card: { backgroundColor: colors.white, borderRadius: 24, padding: spacing.xl, width: '100%', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  errorText: { color: colors.error, fontSize: typography.sizes.small, textAlign: 'center', marginBottom: spacing.md },
});
