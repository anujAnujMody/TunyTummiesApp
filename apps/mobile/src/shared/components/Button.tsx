import { TouchableOpacity, Text, ActivityIndicator, View, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onPress: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
  testID?: string;
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onPress,
  children,
  icon,
  testID,
}: ButtonProps) {
  const buttonStyle = [
    styles.base,
    styles[size],
    variant === 'primary' && styles.primary,
    variant === 'secondary' && styles.secondary,
    variant === 'ghost' && styles.ghost,
    disabled && styles.disabled,
  ];

  const textStyle = [
    styles.text,
    styles[`${size}Text`],
    variant === 'ghost' && styles.ghostText,
    disabled && styles.disabledText,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      testID={testID}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'ghost' ? colors.primary : colors.white} testID="loading-indicator" />
      ) : (
        <>
          <Text style={textStyle}>{children}</Text>
          {icon && <View style={styles.icon}>{icon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
  md: { paddingVertical: spacing.base, paddingHorizontal: spacing.lg },
  lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing.xl },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.lightGreen },
  ghost: { backgroundColor: 'transparent' },
  disabled: { opacity: 0.5 },
  text: { fontWeight: typography.weights.semibold as any },
  smText: { fontSize: typography.sizes.small },
  mdText: { fontSize: typography.sizes.body },
  lgText: { fontSize: typography.sizes.h2 },
  ghostText: { color: colors.primary },
  disabledText: { color: colors.textLight },
  icon: { marginLeft: spacing.sm },
});
