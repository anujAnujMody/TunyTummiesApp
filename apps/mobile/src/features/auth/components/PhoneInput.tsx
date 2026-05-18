import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../shared/theme';
import { Button } from '../../../shared/components';

interface PhoneInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  loading?: boolean;
  error?: string;
}

export function PhoneInput({ value, onChangeText, onSubmit, disabled, loading, error }: PhoneInputProps) {
  const isValid = value.length === 10;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter your mobile number</Text>
      <View style={[styles.inputContainer, error && styles.inputError]}>
        <View style={styles.countryCode}>
          <Text style={styles.flag}>🇮🇳</Text>
          <Text style={styles.code}>+91</Text>
        </View>
        <View style={styles.separator} />
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder="Enter mobile number"
          placeholderTextColor={colors.textLight}
          keyboardType="phone-pad"
          maxLength={10}
          editable={!disabled}
          testID="phone-input"
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
      <View style={styles.buttonContainer}>
        <Button onPress={onSubmit} disabled={!isValid || disabled} loading={loading} size="lg" testID="continue-button">
          Continue
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
  label: { fontSize: typography.sizes.body, color: colors.textDark, marginBottom: spacing.sm, fontWeight: typography.weights.semibold as any },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
  },
  inputError: { borderColor: colors.error },
  countryCode: { flexDirection: 'row', alignItems: 'center' },
  flag: { fontSize: 20, marginRight: spacing.xs },
  code: { fontSize: typography.sizes.body, color: colors.textDark, fontWeight: typography.weights.semibold as any },
  separator: { width: 1, height: 24, backgroundColor: colors.border, marginHorizontal: spacing.sm },
  input: { flex: 1, fontSize: typography.sizes.body, color: colors.textDark },
  errorText: { color: colors.error, fontSize: typography.sizes.small, marginTop: spacing.xs },
  buttonContainer: { marginTop: spacing.lg },
});
