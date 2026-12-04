import { NavigatorScreenParams } from '@react-navigation/native';

export interface GhibliPerson {
  id: string;
  name: string;
  gender: string;
  age: string;
  eye_color: string;
  hair_color: string;
  films: string[];
  url: string;
}

export interface GhibliFilm {
  id: string;
  title: string;
  release_date: string;
}

export type MainTabParamList = {
  Liste: undefined;
  Kaydedilenler: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  Detay: { person: GhibliPerson };
};
