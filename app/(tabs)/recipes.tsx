import { View, FlatList, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCollection } from '@/lib/hooks';
import { Theme } from '@/constants/Theme';
import type { Recipe } from '@/lib/types';
import ContentCard from '@/components/ContentCard';
import EmptyState from '@/components/EmptyState';
import AddModal from '@/components/AddModal';

const CATEGORY_OPTIONS = [
  { label: 'Breakfast', value: 'Breakfast' },
  { label: 'Lunch', value: 'Lunch' },
  { label: 'Dinner', value: 'Dinner' },
  { label: 'Snack', value: 'Snack' },
  { label: 'Dessert', value: 'Dessert' },
];

const CATEGORY_COLORS: Record<string, string> = {
  Breakfast: '#D4A017',
  Lunch: Theme.colors.accent,
  Dinner: Theme.colors.primary,
  Snack: Theme.colors.secondary,
  Dessert: '#A0522D',
};

const FIELDS = [
  { key: 'title', label: 'Recipe Name', placeholder: 'e.g. Grandma\'s Pasta' },
  { key: 'category', label: 'Category', options: CATEGORY_OPTIONS },
  { key: 'ingredients', label: 'Ingredients', placeholder: 'List your ingredients...', multiline: true },
  { key: 'instructions', label: 'Instructions', placeholder: 'Step-by-step instructions...', multiline: true },
];

export default function RecipesScreen() {
  const { items, loading, addItem, deleteItem } = useCollection<Recipe>('recipes');
  const [modalVisible, setModalVisible] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({ category: 'Dinner' });
  const [saving, setSaving] = useState(false);

  const handleChange = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!values.title?.trim()) return;
    setSaving(true);
    await addItem({
      title: values.title.trim(),
      category: values.category || undefined,
      ingredients: values.ingredients?.trim() || undefined,
      instructions: values.instructions?.trim() || undefined,
    });
    setSaving(false);
    setModalVisible(false);
    setValues({ category: 'Dinner' });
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
            <EmptyState icon="🍳" title="No recipes yet" subtitle="Tap + to save your favourite recipes to cook again." />
          }
          renderItem={({ item }) => (
            <ContentCard
              title={item.title}
              badge={item.category}
              badgeColor={item.category ? CATEGORY_COLORS[item.category] : Theme.colors.secondary}
              meta={item.ingredients ? `Ingredients: ${item.ingredients.slice(0, 60)}${item.ingredients.length > 60 ? '…' : ''}` : undefined}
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
        title="Add Recipe"
        fields={FIELDS}
        values={values}
        onChange={handleChange}
        onSubmit={handleSave}
        onClose={() => { setModalVisible(false); setValues({ category: 'Dinner' }); }}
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
