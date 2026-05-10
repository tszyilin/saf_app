import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCollection } from '@/lib/hooks';
import { Theme } from '@/constants/Theme';
import type { Question } from '@/lib/types';
import EmptyState from '@/components/EmptyState';
import AddModal from '@/components/AddModal';

const CATEGORY_OPTIONS = [
  { label: 'Life', value: 'Life' },
  { label: 'Friendship', value: 'Friendship' },
  { label: 'Fun', value: 'Fun' },
  { label: 'Deep', value: 'Deep' },
];

const CATEGORY_COLORS: Record<string, string> = {
  Life: Theme.colors.primary,
  Friendship: Theme.colors.accent,
  Fun: Theme.colors.secondary,
  Deep: '#7B68EE',
};

const FIELDS = [
  { key: 'content', label: 'The Question', placeholder: 'What would you ask...', multiline: true },
  { key: 'category', label: 'Category', options: CATEGORY_OPTIONS },
];

function QuestionCard({ question, onDelete }: { question: Question; onDelete: () => void }) {
  const handleLongPress = () => {
    Alert.alert('Delete', 'Remove this question?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  };

  const catColor = question.category ? CATEGORY_COLORS[question.category] : Theme.colors.secondary;

  return (
    <Pressable onLongPress={handleLongPress} style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardEmoji}>💭</Text>
        {question.category && (
          <View style={[styles.badge, { backgroundColor: catColor }]}>
            <Text style={styles.badgeText}>{question.category}</Text>
          </View>
        )}
      </View>
      <Text style={styles.cardText}>{question.content}</Text>
    </Pressable>
  );
}

export default function QuestionsScreen() {
  const { items, loading, addItem, deleteItem } = useCollection<Question>('questions');
  const [modalVisible, setModalVisible] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({ category: 'Friendship' });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!values.content?.trim()) return;
    setSaving(true);
    await addItem({
      content: values.content.trim(),
      category: values.category || undefined,
    });
    setSaving(false);
    setModalVisible(false);
    setValues({ category: 'Friendship' });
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
              icon="💭"
              title="No questions yet"
              subtitle="Save questions that spark real conversations with people you care about."
            />
          }
          renderItem={({ item }) => (
            <QuestionCard question={item} onDelete={() => deleteItem(item.id)} />
          )}
        />
      )}

      <Pressable style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={28} color={Theme.colors.text.onPrimary} />
      </Pressable>

      <AddModal
        visible={modalVisible}
        title="Add Question"
        fields={FIELDS}
        values={values}
        onChange={(key, val) => setValues(prev => ({ ...prev, [key]: val }))}
        onSubmit={handleSave}
        onClose={() => { setModalVisible(false); setValues({ category: 'Friendship' }); }}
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.sm,
  },
  cardEmoji: { fontSize: 20 },
  badge: {
    borderRadius: Theme.radius.full,
    paddingHorizontal: Theme.spacing.sm,
    paddingVertical: 3,
  },
  badgeText: { fontSize: Theme.fontSize.xs, fontWeight: '600', color: Theme.colors.text.onPrimary },
  cardText: {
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
