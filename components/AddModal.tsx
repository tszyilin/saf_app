import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Theme } from '@/constants/Theme';

export interface Field {
  key: string;
  label: string;
  placeholder?: string;
  multiline?: boolean;
  options?: { label: string; value: string }[];
}

interface AddModalProps {
  visible: boolean;
  title: string;
  fields: Field[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onSubmit: () => void;
  onClose: () => void;
  saving?: boolean;
}

export default function AddModal({
  visible,
  title,
  fields,
  values,
  onChange,
  onSubmit,
  onClose,
  saving = false,
}: AddModalProps) {
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Pressable onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Text style={styles.title}>{title}</Text>
            <Pressable onPress={onSubmit} style={styles.saveBtn} disabled={saving}>
              {saving ? (
                <ActivityIndicator size="small" color={Theme.colors.text.onPrimary} />
              ) : (
                <Text style={styles.saveText}>Save</Text>
              )}
            </Pressable>
          </View>

          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
            {fields.map(field => (
              <View key={field.key} style={styles.fieldGroup}>
                <Text style={styles.label}>{field.label}</Text>
                {field.options ? (
                  <View style={styles.optionRow}>
                    {field.options.map(opt => (
                      <Pressable
                        key={opt.value}
                        onPress={() => onChange(field.key, opt.value)}
                        style={[styles.optionChip, values[field.key] === opt.value && styles.optionChipActive]}
                      >
                        <Text style={[styles.optionText, values[field.key] === opt.value && styles.optionTextActive]}>
                          {opt.label}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                ) : (
                  <TextInput
                    style={[styles.input, field.multiline && styles.inputMulti]}
                    value={values[field.key] ?? ''}
                    onChangeText={val => onChange(field.key, val)}
                    placeholder={field.placeholder ?? ''}
                    placeholderTextColor={Theme.colors.text.muted}
                    multiline={field.multiline}
                    numberOfLines={field.multiline ? 4 : 1}
                    returnKeyType={field.multiline ? 'default' : 'next'}
                  />
                )}
              </View>
            ))}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: Theme.colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
    backgroundColor: Theme.colors.surface,
  },
  title: {
    fontSize: Theme.fontSize.md,
    fontWeight: '600',
    color: Theme.colors.text.primary,
  },
  cancelBtn: { paddingVertical: 6, paddingHorizontal: 4 },
  cancelText: { fontSize: Theme.fontSize.md, color: Theme.colors.text.secondary },
  saveBtn: {
    backgroundColor: Theme.colors.primary,
    paddingVertical: 7,
    paddingHorizontal: Theme.spacing.md,
    borderRadius: Theme.radius.full,
    minWidth: 60,
    alignItems: 'center',
  },
  saveText: { fontSize: Theme.fontSize.sm, fontWeight: '700', color: Theme.colors.text.onPrimary },
  scroll: { flex: 1 },
  scrollContent: { padding: Theme.spacing.md, paddingBottom: Theme.spacing.xxl },
  fieldGroup: { marginBottom: Theme.spacing.lg },
  label: {
    fontSize: Theme.fontSize.sm,
    fontWeight: '600',
    color: Theme.colors.text.secondary,
    marginBottom: Theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.radius.md,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm + 2,
    fontSize: Theme.fontSize.md,
    color: Theme.colors.text.primary,
  },
  inputMulti: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: Theme.spacing.sm + 2,
  },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Theme.spacing.sm },
  optionChip: {
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    borderRadius: Theme.radius.full,
    borderWidth: 1.5,
    borderColor: Theme.colors.border,
    backgroundColor: Theme.colors.surface,
  },
  optionChipActive: {
    borderColor: Theme.colors.primary,
    backgroundColor: Theme.colors.primary,
  },
  optionText: { fontSize: Theme.fontSize.sm, color: Theme.colors.text.secondary, fontWeight: '500' },
  optionTextActive: { color: Theme.colors.text.onPrimary },
});
