import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCollection } from '@/lib/hooks';
import { Theme } from '@/constants/Theme';
import type { Joke } from '@/lib/types';
import EmptyState from '@/components/EmptyState';
import AddModal from '@/components/AddModal';

const FIELDS = [
  { key: 'content', label: 'The Joke', placeholder: 'Write the joke here...', multiline: true },
];

function JokeCard({ joke, onDelete }: { joke: Joke; onDelete: () => void }) {
  const handleLongPress = () => {
    Alert.alert('Delete', 'Remove this joke?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  };

  return (
    <Pressable onLongPress={handleLongPress} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <Text style={styles.cardEmoji}>😄</Text>
      <Text style={styles.cardText}>{joke.content}</Text>
    </Pressable>
  );
}

export default function JokesScreen() {
  const { items, loading, addItem, deleteItem } = useCollection<Joke>('jokes');
  const [modalVisible, setModalVisible] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!values.content?.trim()) return;
    setSaving(true);
    await addItem({ content: values.content.trim() });
    setSaving(false);
    setModalVisible(false);
    setValues({});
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
            <EmptyState icon="😄" title="No jokes yet" subtitle="Save the ones that made you laugh out loud." />
          }
          renderItem={({ item }) => (
            <JokeCard joke={item} onDelete={() => deleteItem(item.id)} />
          )}
        />
      )}

      <Pressable style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={28} color={Theme.colors.text.onPrimary} />
      </Pressable>

      <AddModal
        visible={modalVisible}
        title="Add Joke"
        fields={FIELDS}
        values={values}
        onChange={(key, val) => setValues(prev => ({ ...prev, [key]: val }))}
        onSubmit={handleSave}
        onClose={() => { setModalVisible(false); setValues({}); }}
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
    flexDirection: 'row',
    gap: Theme.spacing.sm,
    alignItems: 'flex-start',
  },
  cardPressed: { opacity: 0.75 },
  cardEmoji: { fontSize: 24, lineHeight: 28 },
  cardText: {
    flex: 1,
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.primary,
    lineHeight: 22,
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
