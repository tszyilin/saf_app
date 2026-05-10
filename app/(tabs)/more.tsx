import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Theme } from '@/constants/Theme';

interface MenuItemProps {
  icon: string;
  emoji: string;
  label: string;
  subtitle: string;
  onPress: () => void;
}

function MenuItem({ emoji, label, subtitle, onPress }: MenuItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, pressed && styles.menuItemPressed]}
      onPress={onPress}
    >
      <View style={styles.menuIcon}>
        <Text style={styles.menuEmoji}>{emoji}</Text>
      </View>
      <View style={styles.menuContent}>
        <Text style={styles.menuLabel}>{label}</Text>
        <Text style={styles.menuSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={Theme.colors.text.muted} />
    </Pressable>
  );
}

export default function MoreScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Collections</Text>
        <View style={styles.card}>
          <MenuItem
            icon="chatbubbles-outline"
            emoji="😄"
            label="My Jokes"
            subtitle="The ones worth remembering"
            onPress={() => router.push('/jokes')}
          />
          <View style={styles.separator} />
          <MenuItem
            icon="help-circle-outline"
            emoji="💭"
            label="Deep Questions"
            subtitle="For meaningful conversations"
            onPress={() => router.push('/questions')}
          />
          <View style={styles.separator} />
          <MenuItem
            icon="bookmark-outline"
            emoji="💬"
            label="Quote Collection"
            subtitle="Wisdom from books & movies"
            onPress={() => router.push('/quotes')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    paddingTop: Theme.spacing.lg,
  },
  section: {
    paddingHorizontal: Theme.spacing.md,
  },
  sectionTitle: {
    fontSize: Theme.fontSize.xs,
    fontWeight: '700',
    color: Theme.colors.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Theme.spacing.sm,
    marginLeft: Theme.spacing.sm,
  },
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.lg,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.md,
    gap: Theme.spacing.md,
  },
  menuItemPressed: { backgroundColor: Theme.colors.surfaceAlt },
  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: Theme.radius.md,
    backgroundColor: Theme.colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuEmoji: { fontSize: 22 },
  menuContent: { flex: 1 },
  menuLabel: {
    fontSize: Theme.fontSize.md,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  menuSubtitle: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.muted,
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: Theme.colors.border,
    marginLeft: Theme.spacing.md + 42 + Theme.spacing.md,
  },
});
