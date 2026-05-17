import { View, Text, StyleSheet } from 'react-native';
import { useAuthStore } from '../../src/features/auth/store/authStore';
import { colors, typography, spacing } from '../../src/shared/theme';

export default function ParentDashboard() {
  const { profile } = useAuthStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parent Dashboard</Text>
      <Text style={styles.subtitle}>Welcome, {profile?.phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  title: {
    fontSize: typography.sizes.h1,
    fontWeight: typography.weights.bold as any,
    color: colors.textDark,
  },
  subtitle: {
    fontSize: typography.sizes.body,
    color: colors.textGray,
    marginTop: spacing.sm,
  },
});
