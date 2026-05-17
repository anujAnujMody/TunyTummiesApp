import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../shared/theme';

export function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>Tiny Tummies</Text>
        <Text style={styles.tagline}>Healthy meals for happy tummies</Text>
      </View>

      <View style={styles.mascotContainer}>
        <Text style={styles.mascot}>🐼</Text>
        <View style={styles.speechBubble}>
          <Text style={styles.speechText}>Fresh meals made with care, delivered to their school.</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.welcomeTitle}>Welcome to Tiny Tummies!</Text>
        <Text style={styles.welcomeSubtitle}>
          Let's get started with wholesome meals made just for your little one.
        </Text>
      </View>

      <View style={styles.decorations}>
        <Text style={styles.decoration}>🌿</Text>
        <Text style={styles.decoration}>☀️</Text>
        <Text style={styles.decoration}>🌸</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  header: { alignItems: 'center', marginBottom: spacing.xl },
  logo: { fontSize: 48, fontWeight: typography.weights.bold as any, color: colors.primary },
  tagline: { fontSize: typography.sizes.body, color: colors.textDark, marginTop: spacing.xs },
  mascotContainer: { alignItems: 'center', marginBottom: spacing.xl },
  mascot: { fontSize: 120 },
  speechBubble: { backgroundColor: colors.lightGreen, padding: spacing.base, borderRadius: 16, marginTop: spacing.md, maxWidth: 200 },
  speechText: { fontSize: typography.sizes.caption, color: colors.textDark, textAlign: 'center' },
  card: { backgroundColor: colors.white, borderRadius: 24, padding: spacing.xl, width: '100%', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  welcomeTitle: { fontSize: typography.sizes.h1, fontWeight: typography.weights.bold as any, color: colors.textDark, marginBottom: spacing.sm, textAlign: 'center' },
  welcomeSubtitle: { fontSize: typography.sizes.body, color: colors.textGray, textAlign: 'center' },
  decorations: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: spacing.xl },
  decoration: { fontSize: 32 },
});
