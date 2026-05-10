import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { Theme } from '@/constants/Theme';
import StarRating from './StarRating';

interface ContentCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
  rating?: number;
  meta?: string;
  onDelete?: () => void;
}

export default function ContentCard({
  title,
  subtitle,
  badge,
  badgeColor,
  rating,
  meta,
  onDelete,
}: ContentCardProps) {
  const handleLongPress = () => {
    if (!onDelete) return;
    Alert.alert('Delete', `Remove "${title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  };

  return (
    <Pressable onLongPress={handleLongPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={2}>{title}</Text>
          {badge && (
            <View style={[styles.badge, { backgroundColor: badgeColor ?? Theme.colors.secondary }]}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          )}
        </View>
        {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
        {meta ? <Text style={styles.meta}>{meta}</Text> : null}
        {rating != null && rating > 0 ? (
          <View style={styles.stars}>
            <StarRating value={rating} readonly size={14} />
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.lg,
    marginHorizontal: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.75 },
  body: { padding: Theme.spacing.md },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Theme.spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: Theme.fontSize.md,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  badge: {
    borderRadius: Theme.radius.full,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: Theme.fontSize.xs,
    fontWeight: '600',
    color: Theme.colors.text.onPrimary,
  },
  subtitle: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.secondary,
    marginTop: 4,
  },
  meta: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.muted,
    marginTop: 4,
  },
  stars: { marginTop: Theme.spacing.sm },
});
