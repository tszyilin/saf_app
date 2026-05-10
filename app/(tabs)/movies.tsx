import { View, FlatList, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCollection } from '@/lib/hooks';
import { Theme, STATUS_LABELS } from '@/constants/Theme';
import type { Movie, MovieStatus } from '@/lib/types';
import ContentCard from '@/components/ContentCard';
import EmptyState from '@/components/EmptyState';
import AddModal from '@/components/AddModal';

const STATUS_OPTIONS = [
  { label: 'Want to Watch', value: 'want_to_watch' },
  { label: 'Watched', value: 'watched' },
];

const RATING_OPTIONS = [
  { label: '★', value: '1' },
  { label: '★★', value: '2' },
  { label: '★★★', value: '3' },
  { label: '★★★★', value: '4' },
  { label: '★★★★★', value: '5' },
];

const FIELDS = [
  { key: 'title', label: 'Title', placeholder: 'Movie title' },
  { key: 'director', label: 'Director', placeholder: 'Director name' },
  { key: 'year', label: 'Year', placeholder: 'e.g. 2024' },
  { key: 'status', label: 'Status', options: STATUS_OPTIONS },
  { key: 'rating', label: 'Rating', options: RATING_OPTIONS },
  { key: 'notes', label: 'Notes', placeholder: 'Your thoughts...', multiline: true },
];

const BADGE_COLORS: Record<MovieStatus, string> = {
  want_to_watch: Theme.colors.secondary,
  watched: Theme.colors.primary,
};

export default function MoviesScreen() {
  const { items, loading, addItem, deleteItem } = useCollection<Movie>('movies');
  const [modalVisible, setModalVisible] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({ status: 'want_to_watch' });
  const [saving, setSaving] = useState(false);

  const handleChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!values.title?.trim()) return;
    setSaving(true);
    await addItem({
      title: values.title.trim(),
      director: values.director?.trim() || undefined,
      year: values.year ? parseInt(values.year) : undefined,
      status: (values.status || 'want_to_watch') as MovieStatus,
      rating: values.rating ? parseInt(values.rating) : undefined,
      notes: values.notes?.trim() || undefined,
    });
    setSaving(false);
    setModalVisible(false);
    setValues({ status: 'want_to_watch' });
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
            <EmptyState icon="🎬" title="No movies yet" subtitle="Tap + to add movies you've watched or want to see." />
          }
          renderItem={({ item }) => (
            <ContentCard
              title={item.title}
              subtitle={item.director ? `${item.director}${item.year ? ` · ${item.year}` : ''}` : item.year?.toString()}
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
        title="Add Movie"
        fields={FIELDS}
        values={values}
        onChange={handleChange}
        onSubmit={handleSave}
        onClose={() => { setModalVisible(false); setValues({ status: 'want_to_watch' }); }}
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
