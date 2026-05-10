import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCollection } from '@/lib/hooks';
import { Theme } from '@/constants/Theme';
import type { Quote, SourceType } from '@/lib/types';
import EmptyState from '@/components/EmptyState';
import AddModal from '@/components/AddModal';

const SOURCE_TYPE_OPTIONS = [
  { label: 'Book', value: 'book' },
  { label: 'Movie', value: 'movie' },
  { label: 'Other', value: 'other' },
];

const FIELDS = [
  { key: 'content', label: 'Quote', placeholder: 'The words that stayed with you...', multiline: true },
  { key: 'author', label: 'Author / Character', placeholder: 'Who said it?' },
  { key: 'source', label: 'Source', placeholder: 'Book or movie title' },
  { key: 'source_type', label: 'Source Type', options: SOURCE_TYPE_OPTIONS },
];

const SOURCE_ICONS: Record<SourceType, string> = {
  book: '📖',
  movie: '🎬',
  other: '✨',
};

function QuoteCard({ quote, onDelete }: { quote: Quote; onDelete: () => void }) {
  const handleLongPress = () => {
    Alert.alert('Delete', 'Remove this quote?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  };

  return (
    <Pressable onLongPress={handleLongPress} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <Text style={styles.openMark}>"</Text>
      <Text style={styles.quoteText}>{quote.content}</Text>
      <View style={styles.attribution}>
        {quote.source_type && (
          <Text style={styles.sourceIcon}>{SOURCE_ICONS[quote.source_type]}</Text>
        )}
        <View>
          {quote.author ? <Text style={styles.author}>— {quote.author}</Text> : null}
          {quote.source ? <Text style={styles.source}>{quote.source}</Text> : null}
        </View>
      </View>
    </Pressable>
  );
}

export default function QuotesScreen() {
  const { items, loading, addItem, deleteItem } = useCollection<Quote>('quotes');
  const [modalVisible, setModalVisible] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({ source_type: 'book' });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!values.content?.trim()) return;
    setSaving(true);
    await addItem({
      content: values.content.trim(),
      author: values.author?.trim() || undefined,
      source: values.source?.trim() || undefined,
      source_type: (values.source_type || 'book') as SourceType,
    });
    setSaving(false);
    setModalVisible(false);
    setValues({ source_type: 'book' });
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Theme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.id}
          contentContainerStyle={items.length === 0 ? styles.emptyContainer : styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon="💬"
              title="No quotes yet"
              subtitle="Save lines from books and movies that moved you. One will appear on your home screen every day."
            />
          }
          renderItem={({ item }) => (
            <QuoteCard quote={item} onDelete={() => deleteItem(item.id)} />
          )}
        />
      )}

      <Pressable style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={28} color={Theme.colors.text.onPrimary} />
      </Pressable>

      <AddModal
        visible={modalVisible}
        title="Add Quote"
        fields={FIELDS}
        values={values}
        onChange={(key, val) => setValues(prev => ({ ...prev, [key]: val }))}
        onSubmit={handleSave}
        onClose={() => { setModalVisible(false); setValues({ source_type: 'book' }); }}
        saving={saving}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  listContent: { paddingTop: Theme.spacing.md, paddingHorizontal: Theme.spacing.md, paddingBottom: 100 },
  emptyContainer: { flex: 1 },
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.lg,
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  cardPressed: { opacity: 0.75 },
  openMark: {
    fontFamily: 'Lora_400Regular',
    fontSize: 40,
    color: Theme.colors.secondary,
    lineHeight: 36,
    marginBottom: -Theme.spacing.xs,
  },
  quoteText: {
    fontFamily: 'Lora_400Regular_Italic',
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.primary,
    lineHeight: 24,
    marginBottom: Theme.spacing.sm,
  },
  attribution: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.sm,
    paddingTop: Theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  sourceIcon: { fontSize: 18 },
  author: {
    fontSize: Theme.fontSize.sm,
    color: Theme.colors.primary,
    fontStyle: 'italic',
  },
  source: {
    fontSize: Theme.fontSize.xs,
    color: Theme.colors.text.muted,
  },
  fab: {
    position: 'absolute',
    bottom: Theme.spacing.xl,
    right: Theme.spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});
