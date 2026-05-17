import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../../shared/theme';

interface TrustBadge {
  icon: string;
  text: string;
}

interface TrustBadgesProps {
  badges: TrustBadge[];
}

export function TrustBadges({ badges }: TrustBadgesProps) {
  return (
    <View style={styles.container}>
      {badges.map((badge, index) => (
        <View key={index} style={styles.badge} testID="trust-badge">
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>{badge.icon}</Text>
          </View>
          <Text style={styles.text}>{badge.text}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: spacing.xl },
  badge: { alignItems: 'center', flex: 1 },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.lightGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  icon: { fontSize: 24 },
  text: { fontSize: typography.sizes.small, color: colors.textDark, textAlign: 'center', fontWeight: typography.weights.semibold as any },
});
