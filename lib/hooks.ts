import { useState, useEffect, useCallback } from 'react';
import { supabase } from './supabase';

export function useCollection<T extends { id: string }>(tableName: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from(tableName)
      .select('*')
      .order('created_at', { ascending: false });
    if (err) setError(err.message);
    else setItems((data as T[]) ?? []);
    setLoading(false);
  }, [tableName]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const addItem = async (item: Omit<T, 'id' | 'created_at'>): Promise<boolean> => {
    const { data, error: err } = await supabase
      .from(tableName)
      .insert(item)
      .select()
      .single();
    if (err) { setError(err.message); return false; }
    setItems(prev => [data as T, ...prev]);
    return true;
  };

  const deleteItem = async (id: string): Promise<boolean> => {
    const { error: err } = await supabase.from(tableName).delete().eq('id', id);
    if (err) { setError(err.message); return false; }
    setItems(prev => prev.filter(item => item.id !== id));
    return true;
  };

  return { items, loading, error, addItem, deleteItem, refetch: fetchItems };
}
