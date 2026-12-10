import AsyncStorage from '@react-native-async-storage/async-storage';
import { GhibliPerson } from '../types/ghibli';

const SAVED_PEOPLE_KEY = '@bsm447_saved_people';

export async function getSavedPeople(): Promise<GhibliPerson[]> {
  try {
    const raw = await AsyncStorage.getItem(SAVED_PEOPLE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GhibliPerson[]) : [];
  } catch {
    return [];
  }
}

export async function isPersonSaved(id: string): Promise<boolean> {
  const savedPeople = await getSavedPeople();
  return savedPeople.some((person) => person.id === id);
}

export async function savePerson(
  person: GhibliPerson
): Promise<GhibliPerson[]> {
  const savedPeople = await getSavedPeople();
  const alreadyExists = savedPeople.some((item) => item.id === person.id);

  if (alreadyExists) {
    return savedPeople;
  }

  const updated = [...savedPeople, person];
  await AsyncStorage.setItem(SAVED_PEOPLE_KEY, JSON.stringify(updated));
  return updated;
}

export async function removePerson(id: string): Promise<GhibliPerson[]> {
  const savedPeople = await getSavedPeople();
  const updated = savedPeople.filter((person) => person.id !== id);
  await AsyncStorage.setItem(SAVED_PEOPLE_KEY, JSON.stringify(updated));
  return updated;
}
