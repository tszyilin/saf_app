import { View, Pressable, StyleSheet } from 'react-native';
import { Theme } from '@/constants/Theme';

interface StarRatingProps {
  value: number;
  onChange?: (val: number) => void;
  size?: number;
  readonly?: boolean;
}

export default function StarRating({ value, onChange, size = 20, readonly = false }: StarRatingProps) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map(star => (
        <Pressable
          key={star}
          onPress={() => !readonly && onChange?.(star === value ? 0 : star)}
          style={{ marginRight: 2 }}
          disabled={readonly}
        >
          <View style={[
            styles.star,
            { width: size, height: size, borderRadius: size / 2 },
            star <= value ? styles.filled : styles.empty,
          ]} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  star: {},
  filled: { backgroundColor: Theme.colors.star },
  empty: { backgroundColor: Theme.colors.border },
});
