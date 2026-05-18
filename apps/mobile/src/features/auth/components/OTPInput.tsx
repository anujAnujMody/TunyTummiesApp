import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../shared/theme';
import { Button } from '../../../shared/components';

interface OTPInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  timeRemaining: number;
  formattedTime: string;
  isExpired: boolean;
  canResend: boolean;
  onResend: () => void;
  loading?: boolean;
}

export function OTPInput({
  value,
  onChangeText,
  onSubmit,
  timeRemaining,
  formattedTime,
  isExpired,
  canResend,
  onResend,
  loading,
}: OTPInputProps) {
  const isComplete = value.length === 6;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify your number</Text>
      <Text style={styles.subtitle}>We&apos;ve sent a 6-digit OTP to</Text>
      <Text style={styles.phone}>+91 &bull;&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;0</Text>

      <View style={styles.otpContainer}>
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <View
            key={index}
            style={[
              styles.otpBox,
              index < value.length && styles.otpBoxFilled,
              index === value.length && styles.otpBoxActive,
            ]}
            testID="otp-box"
          >
            <Text style={[styles.otpDigit, index < value.length && styles.otpDigitFilled]}>
              {value[index] || ''}
            </Text>
          </View>
        ))}
      </View>

      <TextInput
        style={styles.hiddenInput}
        value={value}
        onChangeText={onChangeText}
        keyboardType="number-pad"
        maxLength={6}
        testID="otp-input"
        autoFocus
      />

      <View style={styles.timerContainer}>
        <Text style={styles.timer}>OTP expires in {formattedTime}</Text>
      </View>

      <View style={styles.securityNote}>
        <Text style={styles.securityText}>For your security, please do not share this OTP with anyone.</Text>
      </View>

      <View style={styles.resendContainer}>
        <Text style={styles.resendLabel}>Didn&apos;t receive the code?</Text>
        <TouchableOpacity onPress={onResend} disabled={!canResend}>
          <Text style={[styles.resendButton, !canResend && styles.resendDisabled]}>
            Resend OTP
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <Button onPress={onSubmit} disabled={!isComplete} loading={loading} size="lg">
          Verify
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', alignItems: 'center' },
  title: { fontSize: typography.sizes.h1, color: colors.textDark, fontWeight: typography.weights.bold as any, marginBottom: spacing.xs },
  subtitle: { fontSize: typography.sizes.body, color: colors.textGray, marginBottom: spacing.xs },
  phone: { fontSize: typography.sizes.h2, color: colors.textDark, fontWeight: typography.weights.semibold as any, marginBottom: spacing.xl },
  otpContainer: { flexDirection: 'row', gap: spacing.xs, marginBottom: spacing.lg, justifyContent: 'center' },
  otpBox: {
    width: 40,
    height: 48,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  otpBoxActive: { borderColor: colors.primary },
  otpBoxFilled: { borderColor: colors.primary, backgroundColor: colors.lightGreen },
  otpDigit: { fontSize: typography.sizes.h1, color: colors.textLight, fontWeight: typography.weights.bold as any },
  otpDigitFilled: { color: colors.primary },
  hiddenInput: { position: 'absolute', opacity: 0, width: 1, height: 1 },
  timerContainer: { marginBottom: spacing.lg },
  timer: { fontSize: typography.sizes.body, color: colors.textGray },
  securityNote: { backgroundColor: colors.lightGreen, padding: spacing.base, borderRadius: 12, marginBottom: spacing.xl, width: '100%' },
  securityText: { fontSize: typography.sizes.caption, color: colors.textDark, textAlign: 'center' },
  resendContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl },
  resendLabel: { fontSize: typography.sizes.caption, color: colors.textGray, marginRight: spacing.xs },
  resendButton: { fontSize: typography.sizes.caption, color: colors.primary, fontWeight: typography.weights.semibold as any },
  resendDisabled: { opacity: 0.5 },
  buttonContainer: { width: '100%' },
});
