import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { PhoneInput } from '../components/PhoneInput';
import { TrustBadges } from '../components/TrustBadges';
import { useAuth } from '../hooks/useAuth';
import { useAuthStore } from '../store/authStore';
import { colors, typography, spacing } from '../../../shared/theme';

const trustBadges = [
  { icon: '🍃', text: 'Fresh meals\nmade with care' },
  { icon: '🛡️', text: 'Hygienic &\nsafe' },
  { icon: '🚚', text: 'Delivered on time\nto school' },
];

export function LoginScreen() {
  const router = useRouter();
  const { confirmation, sendOTP } = useAuth();
  const { isLoading, error } = useAuthStore();
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (confirmation) {
      router.push('/(auth)/verify');
    }
  }, [confirmation, router]);

  const handleSubmit = async () => {
    await sendOTP(`+91${phone}`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.logo}>Tiny Tummies</Text>
        <Text style={styles.tagline}>Healthy meals for happy tummies</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.welcomeTitle}>Welcome to Tiny Tummies!</Text>
        <Text style={styles.welcomeSubtitle}>
          Let's get started with wholesome meals made just for your little one.
        </Text>

        <PhoneInput
          value={phone}
          onChangeText={setPhone}
          onSubmit={handleSubmit}
          disabled={isLoading}
          loading={isLoading}
          error={error ?? undefined}
        />
      </View>

      <TrustBadges badges={trustBadges} />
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
  welcomeTitle: { fontSize: typography.sizes.h1, fontWeight: typography.weights.bold as any, color: colors.textDark, marginBottom: spacing.sm, textAlign: 'center' },
  welcomeSubtitle: { fontSize: typography.sizes.body, color: colors.textGray, textAlign: 'center', marginBottom: spacing.lg },
});
