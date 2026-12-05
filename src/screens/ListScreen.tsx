import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { fetchPeople } from '../services/ghibliApi';
import {
  GhibliPerson,
  MainTabParamList,
  RootStackParamList,
} from '../types/ghibli';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Liste'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function ListScreen({ navigation }: Props) {
  const [people, setPeople] = useState<GhibliPerson[]>([]);

  useEffect(() => {
    const loadPeople = async () => {
      try {
        const data = await fetchPeople();
        setPeople(data);
      } catch (err) {
        console.error('Karakter verisi alınırken hata oluştu:', err);
      }
    };

    loadPeople();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={people}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={() => navigation.navigate('Detay', { person: item })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={COLORS.textSecondary}
            />
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  cardPressed: {
    backgroundColor: COLORS.primaryLight,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginRight: SPACING.sm,
  },
});
