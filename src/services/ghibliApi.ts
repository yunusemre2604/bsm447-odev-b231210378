import { GhibliFilm, GhibliPerson } from '../types/ghibli';

export const PEOPLE_API_URL = 'https://ghibliapi.vercel.app/people';

export async function fetchPeople(): Promise<GhibliPerson[]> {
  const response = await fetch(PEOPLE_API_URL);

  if (!response.ok) {
    throw new Error(`Sunucudan veri alınamadı (Hata kodu: ${response.status}).`);
  }

  const data: GhibliPerson[] = await response.json();
  return data;
}

export async function fetchFilmByUrl(filmUrl: string): Promise<GhibliFilm> {
  const response = await fetch(filmUrl);

  if (!response.ok) {
    throw new Error(
      `Film bilgisi alınamadı (Hata kodu: ${response.status}).`
    );
  }

  const data: GhibliFilm = await response.json();
  return data;
}
