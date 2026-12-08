import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../types/ghibli';

type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;

function formatField(value?: string): string {
  const trimmed = value?.trim();
  if (
    !trimmed ||
    trimmed.toUpperCase() === 'NA' ||
    trimmed.toLowerCase() === 'unknown'
  ) {
    return 'Bilinmiyor';
  }
  return trimmed;
}

export default function DetailScreen({ route }: Props) {
  const { person } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.card}>
        <Text style={styles.name}>{person.name}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Cinsiyet</Text>
          <Text style={styles.value}>{formatField(person.gender)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Yaş</Text>
          <Text style={styles.value}>{formatField(person.age)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Göz Rengi</Text>
          <Text style={styles.value}>{formatField(person.eye_color)}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
  },
});
