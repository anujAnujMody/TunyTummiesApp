import { View, TextInput, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  error?: string;
  disabled?: boolean;
  keyboardType?: 'default' | 'number-pad' | 'phone-pad' | 'email-address';
  maxLength?: number;
  leftIcon?: React.ReactNode;
}

export function Input({
  value,
  onChangeText,
  placeholder,
  error,
  disabled = false,
  keyboardType = 'default',
  maxLength,
  leftIcon,
}: InputProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.inputContainer, error && styles.inputError, disabled && styles.inputDisabled]}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textLight}
          editable={!disabled}
          keyboardType={keyboardType}
          maxLength={maxLength}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },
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
  inputDisabled: { opacity: 0.5 },
  leftIcon: { marginRight: spacing.sm },
  input: { flex: 1, fontSize: typography.sizes.body, color: colors.textDark },
  errorText: { color: colors.error, fontSize: typography.sizes.small, marginTop: spacing.xs },
});
