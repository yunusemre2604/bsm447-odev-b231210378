import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING } from '../constants/theme';
import { fetchFilmByUrl } from '../services/ghibliApi';
import {
  isPersonSaved,
  removePerson,
  savePerson,
} from '../storage/savedPeopleStorage';
import { GhibliFilm, RootStackParamList } from '../types/ghibli';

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
  const firstFilmUrl = person.films?.[0] ?? null;

  const [film, setFilm] = useState<GhibliFilm | null>(null);
  const [filmLoading, setFilmLoading] = useState(firstFilmUrl !== null);
  const [filmError, setFilmError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const loadFirstFilm = useCallback(async () => {
    if (!firstFilmUrl) {
      setFilm(null);
      setFilmError(null);
      setFilmLoading(false);
      return;
    }

    setFilmLoading(true);
    setFilmError(null);

    try {
      const data = await fetchFilmByUrl(firstFilmUrl);
      if (isMountedRef.current) {
        setFilm(data);
      }
    } catch {
      if (isMountedRef.current) {
        setFilmError('İlk film bilgisi alınamadı.');
      }
    } finally {
      if (isMountedRef.current) {
        setFilmLoading(false);
      }
    }
  }, [firstFilmUrl]);

  useEffect(() => {
    loadFirstFilm();
  }, [loadFirstFilm]);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      isPersonSaved(person.id).then((result) => {
        if (active) {
          setSaved(result);
        }
      });

      return () => {
        active = false;
      };
    }, [person.id])
  );

  const handleToggleSave = async () => {
    if (saved) {
      await removePerson(person.id);
      setSaved(false);
    } else {
      await savePerson(person);
      setSaved(true);
    }
  };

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

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>İlk Film</Text>

        {!firstFilmUrl ? (
          <Text style={styles.mutedText}>Film bilgisi yok</Text>
        ) : filmLoading ? (
          <View style={styles.filmLoadingRow}>
            <ActivityIndicator size="small" color={COLORS.primary} />
            <Text style={styles.mutedText}>Film bilgisi yükleniyor...</Text>
          </View>
        ) : filmError !== null ? (
          <View style={styles.filmErrorContainer}>
            <Text style={styles.filmErrorText}>{filmError}</Text>
            <Pressable style={styles.filmRetryButton} onPress={loadFirstFilm}>
              <Text style={styles.filmRetryText}>Tekrar dene</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.filmTitle}>
            {film ? film.title : 'Film bilgisi yok'}
          </Text>
        )}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.actionButton,
          saved ? styles.removeButton : styles.saveButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={handleToggleSave}
      >
        <Ionicons
          name={saved ? 'bookmark' : 'bookmark-outline'}
          size={20}
          color={COLORS.white}
          style={styles.actionIcon}
        />
        <Text style={styles.actionButtonText}>
          {saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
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
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  filmTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
  },
  mutedText: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  filmLoadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  filmErrorContainer: {
    gap: SPACING.sm,
    alignItems: 'flex-start',
  },
  filmErrorText: {
    fontSize: 14,
    color: COLORS.error,
  },
  filmRetryButton: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
  },
  filmRetryText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.md,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
  },
  removeButton: {
    backgroundColor: COLORS.error,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  actionIcon: {
    marginRight: SPACING.sm,
  },
  actionButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
