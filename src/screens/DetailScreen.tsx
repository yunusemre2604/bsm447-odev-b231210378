import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS, SPACING } from '../constants/theme';
import { RootStackParamList } from '../types/ghibli';

type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;

export default function DetailScreen({ route }: Props) {
  const personName = route.params?.person?.name ?? 'Karakter Detayı';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{personName}</Text>
      <Text style={styles.subtitle}>
        Karakter ayrıntıları burada görüntülenecek.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
