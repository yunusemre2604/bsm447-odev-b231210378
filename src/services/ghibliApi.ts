import { GhibliPerson } from '../types/ghibli';

export const PEOPLE_API_URL = 'https://ghibliapi.vercel.app/people';

export async function fetchPeople(): Promise<GhibliPerson[]> {
  const response = await fetch(PEOPLE_API_URL);

  if (!response.ok) {
    throw new Error(`Sunucudan veri alınamadı (Hata kodu: ${response.status}).`);
  }

  const data: GhibliPerson[] = await response.json();
  return data;
}
