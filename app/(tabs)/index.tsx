import { View, Text, StyleSheet, ActivityIndicator, Pressable, StatusBar } from 'react-native';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Theme } from '@/constants/Theme';
import type { Quote } from '@/lib/types';

function getDailyQuote(quotes: Quote[]): Quote | null {
  if (!quotes.length) return null;
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return quotes[dayOfYear % quotes.length];
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('quotes')
      .select('*')
      .then(({ data }) => {
        if (data) setQuote(getDailyQuote(data));
        setLoading(false);
      });
  }, []);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.dateBar}>
        <Text style={styles.appName}>My Space</Text>
        <Text style={styles.date}>{today}</Text>
      </View>

      <View style={styles.centerContent}>
        {loading ? (
          <ActivityIndicator size="large" color={Theme.colors.primary} />
        ) : quote ? (
          <View style={styles.quoteCard}>
            <Text style={styles.openQuote}>"</Text>
            <Text style={styles.quoteText}>{quote.content}</Text>
            <Text style={styles.closeQuote}>"</Text>
            <View style={styles.divider} />
            <View style={styles.attribution}>
              {quote.author ? <Text style={styles.author}>— {quote.author}</Text> : null}
              {quote.source ? <Text style={styles.source}>{quote.source}</Text> : null}
            </View>
          </View>
        ) : (
          <View style={styles.emptyQuote}>
            <Text style={styles.emptyIcon}>✨</Text>
            <Text style={styles.emptyTitle}>No quotes yet</Text>
            <Text style={styles.emptySubtitle}>
              Add quotes from your books and movies — one will appear here every day.
            </Text>
            <Pressable style={styles.emptyBtn} onPress={() => router.push('/quotes')}>
              <Text style={styles.emptyBtnText}>Add a Quote</Text>
            </Pressable>
          </View>
        )}
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Theme.spacing.sm }]}>
        <Text style={styles.footerText}>Quote of the Day · Changes every morning</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  dateBar: {
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.md,
    paddingBottom: Theme.spacing.sm,
  },
  appName: {
    fontFamily: 'Lora_700Bold',
    fontSize: Theme.fontSize.xxl,
    color: Theme.colors.text.primary,
  },
  date: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.muted,
    marginTop: 2,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Theme.spacing.lg,
  },
  quoteCard: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.xl,
    padding: Theme.spacing.xl,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    shadowColor: '#3D2B1F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  openQuote: {
    fontFamily: 'Lora_400Regular',
    fontSize: 64,
    color: Theme.colors.secondary,
    lineHeight: 56,
    marginBottom: -Theme.spacing.sm,
  },
  quoteText: {
    fontFamily: 'Lora_400Regular_Italic',
    fontSize: Theme.fontSize.xl,
    color: Theme.colors.text.primary,
    lineHeight: 32,
  },
  closeQuote: {
    fontFamily: 'Lora_400Regular',
    fontSize: 64,
    color: Theme.colors.secondary,
    lineHeight: 40,
    textAlign: 'right',
    marginTop: -Theme.spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.border,
    marginVertical: Theme.spacing.md,
  },
  attribution: { gap: 4 },
  author: {
    fontFamily: 'Lora_400Regular',
    fontSize: Theme.fontSize.md,
    color: Theme.colors.primary,
    fontStyle: 'italic',
  },
  source: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.muted,
    marginLeft: Theme.spacing.md,
  },
  emptyQuote: {
    alignItems: 'center',
    padding: Theme.spacing.xl,
  },
  emptyIcon: { fontSize: 56, marginBottom: Theme.spacing.md },
  emptyTitle: {
    fontFamily: 'Lora_700Bold',
    fontSize: Theme.fontSize.xl,
    color: Theme.colors.text.primary,
    marginBottom: Theme.spacing.sm,
  },
  emptySubtitle: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.text.muted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: Theme.spacing.lg,
  },
  emptyBtn: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: Theme.spacing.sm + 2,
    paddingHorizontal: Theme.spacing.xl,
    borderRadius: Theme.radius.full,
  },
  emptyBtnText: {
    color: Theme.colors.text.onPrimary,
    fontWeight: '600',
    fontSize: Theme.fontSize.md,
  },
  footer: {
    alignItems: 'center',
    paddingTop: Theme.spacing.md,
  },
  footerText: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.muted,
    letterSpacing: 0.3,
  },
});
