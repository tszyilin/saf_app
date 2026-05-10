import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCollection } from '@/lib/hooks';
import { Theme, STATUS_LABELS } from '@/constants/Theme';
import type { Book, BookStatus } from '@/lib/types';
import ContentCard from '@/components/ContentCard';
import EmptyState from '@/components/EmptyState';
import AddModal from '@/components/AddModal';

const STATUS_OPTIONS = [
  { label: 'Want to Read', value: 'want_to_read' },
  { label: 'Reading', value: 'reading' },
  { label: 'Read', value: 'read' },
];

const RATING_OPTIONS = [
  { label: '★', value: '1' },
  { label: '★★', value: '2' },
  { label: '★★★', value: '3' },
  { label: '★★★★', value: '4' },
  { label: '★★★★★', value: '5' },
];

const FIELDS = [
  { key: 'title', label: 'Title', placeholder: 'Book title' },
  { key: 'author', label: 'Author', placeholder: 'Author name' },
  { key: 'status', label: 'Status', options: STATUS_OPTIONS },
  { key: 'rating', label: 'Rating', options: RATING_OPTIONS },
  { key: 'notes', label: 'Notes', placeholder: 'Your thoughts...', multiline: true },
];

const BADGE_COLORS: Record<BookStatus, string> = {
  want_to_read: Theme.colors.secondary,
  reading: Theme.colors.accent,
  read: Theme.colors.primary,
};

export default function BooksScreen() {
  const { items, loading, addItem, deleteItem } = useCollection<Book>('books');
  const [modalVisible, setModalVisible] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({ status: 'want_to_read' });
  const [saving, setSaving] = useState(false);

  const handleChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!values.title?.trim()) return;
    setSaving(true);
    await addItem({
      title: values.title.trim(),
      author: values.author?.trim() || undefined,
      status: (values.status || 'want_to_read') as BookStatus,
      rating: values.rating ? parseInt(values.rating) : undefined,
      notes: values.notes?.trim() || undefined,
    });
    setSaving(false);
    setModalVisible(false);
    setValues({ status: 'want_to_read' });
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
            <EmptyState icon="📚" title="No books yet" subtitle="Tap + to add a book you've read, are reading, or want to read." />
          }
          renderItem={({ item }) => (
            <ContentCard
              title={item.title}
              subtitle={item.author}
              badge={STATUS_LABELS[item.status]}
              badgeColor={BADGE_COLORS[item.status]}
              rating={item.rating}
              meta={item.notes}
              onDelete={() => deleteItem(item.id)}
            />
          )}
        />
      )}

      <Pressable style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={28} color={Theme.colors.text.onPrimary} />
      </Pressable>

      <AddModal
        visible={modalVisible}
        title="Add Book"
        fields={FIELDS}
        values={values}
        onChange={handleChange}
        onSubmit={handleSave}
        onClose={() => { setModalVisible(false); setValues({ status: 'want_to_read' }); }}
        saving={saving}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Theme.colors.background },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  listContent: { paddingTop: Theme.spacing.md, paddingBottom: 100 },
  emptyContainer: { flex: 1 },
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
