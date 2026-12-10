import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  CompositeScreenProps,
  useFocusEffect,
} from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { getSavedPeople } from '../storage/savedPeopleStorage';
import {
  GhibliPerson,
  MainTabParamList,
  RootStackParamList,
} from '../types/ghibli';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Kaydedilenler'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function SavedScreen({ navigation }: Props) {
  const [savedPeople, setSavedPeople] = useState<GhibliPerson[]>([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      getSavedPeople().then((data) => {
        if (active) {
          setSavedPeople(data);
        }
      });

      return () => {
        active = false;
      };
    }, [])
  );

  if (savedPeople.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="bookmark-outline"
          size={48}
          color={COLORS.textSecondary}
        />
        <Text style={styles.emptyText}>Henüz kaydedilen karakter yok.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={savedPeople}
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
  emptyContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyText: {
    marginTop: SPACING.md,
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  listContent: {
    padding: SPACING.lg,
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
